package br.com.matriculas.web;

import java.net.InetAddress;
import java.net.UnknownHostException;
import java.util.List;
import java.util.UUID;

import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.Professor;
import br.com.matriculas.model.Usuario;
import br.com.matriculas.repository.UsuarioRepository;

/**
 * Entra sem senha nas contas de teste, para demonstrar o sistema.
 * Só existe com app.login-rapido=true e só atende o próprio computador. Nunca ligar em servidor publicado.
 */
@RestController
@RequestMapping("/api/login-rapido")
@ConditionalOnProperty(name = "app.login-rapido", havingValue = "true")
class LoginRapidoController {

    private static final List<String> CONTAS = List.of("aluno", "professor", "secretaria");

    private final UsuarioRepository usuarios;
    private final SessaoController sessoes;

    LoginRapidoController(UsuarioRepository usuarios, SessaoController sessoes) {
        this.usuarios = usuarios;
        this.sessoes = sessoes;
    }

    /** Cria as contas de aluno e professor de teste, com senha aleatória, se ainda não existirem. */
    @Bean
    ApplicationRunner contasDeTeste() {
        return args -> {
            criar(new Aluno(), "aluno", "Aluno de Teste");
            criar(new Professor(), "professor", "Professor de Teste");
        };
    }

    private void criar(Usuario conta, String login, String nome) {
        if (usuarios.findByLogin(login).isPresent()) {
            return;
        }
        conta.setLogin(login);
        conta.setNome(nome);
        conta.definirSenha(UUID.randomUUID().toString());
        usuarios.save(conta);
    }

    @GetMapping
    List<String> contas(HttpServletRequest pedido) {
        exigirPedidoLocal(pedido);
        return CONTAS.stream().filter(login -> usuarios.findByLogin(login).isPresent()).toList();
    }

    @PostMapping("/{login}")
    Respostas.Pessoa entrar(@PathVariable String login, HttpServletRequest pedido, HttpServletResponse resposta) {
        exigirPedidoLocal(pedido);
        Usuario usuario = usuarios.findByLogin(login)
                .filter(u -> CONTAS.contains(login))
                .orElseThrow(LoginRapidoController::naoEncontrado);
        var papel = new SimpleGrantedAuthority("ROLE_" + usuario.getPerfil().name());
        var auth = UsernamePasswordAuthenticationToken.authenticated(usuario.getLogin(), null, List.of(papel));
        return sessoes.abrirSessao(auth, pedido, resposta);
    }

    private static void exigirPedidoLocal(HttpServletRequest pedido) {
        try {
            // getRemoteAddr devolve um IP literal, então não há consulta de DNS.
            if (InetAddress.getByName(pedido.getRemoteAddr()).isLoopbackAddress()) {
                return;
            }
        } catch (UnknownHostException e) {
            // Endereço inválido é tratado como pedido de fora.
        }
        throw naoEncontrado();
    }

    private static ResponseStatusException naoEncontrado() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND);
    }
}
