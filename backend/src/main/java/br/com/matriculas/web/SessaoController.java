package br.com.matriculas.web;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;

import br.com.matriculas.model.Usuario;
import br.com.matriculas.service.Usuarios;

@RestController
@RequestMapping("/api")
class SessaoController {

    record Credenciais(@NotBlank String login, @NotBlank String senha) {
    }

    private final AuthenticationManager autenticacao;
    private final SecurityContextRepository contextos;
    private final Usuarios usuarios;

    SessaoController(AuthenticationManager autenticacao, SecurityContextRepository contextos, Usuarios usuarios) {
        this.autenticacao = autenticacao;
        this.contextos = contextos;
        this.usuarios = usuarios;
    }

    @PostMapping("/login")
    Respostas.Pessoa entrar(@Valid @RequestBody Credenciais c, HttpServletRequest pedido, HttpServletResponse resposta) {
        Authentication auth = autenticacao
                .authenticate(UsernamePasswordAuthenticationToken.unauthenticated(c.login(), c.senha()));
        return abrirSessao(auth, pedido, resposta);
    }

    Respostas.Pessoa abrirSessao(Authentication auth, HttpServletRequest pedido, HttpServletResponse resposta) {
        if (pedido.getSession(false) != null) {
            pedido.changeSessionId();
        }
        var contexto = SecurityContextHolder.createEmptyContext();
        contexto.setAuthentication(auth);
        contextos.saveContext(contexto, pedido, resposta);
        return Respostas.Pessoa.de(usuarios.buscar(auth.getName(), Usuario.class));
    }

    @GetMapping("/eu")
    Respostas.Pessoa eu(Authentication auth) {
        return Respostas.Pessoa.de(usuarios.buscar(auth.getName(), Usuario.class));
    }
}
