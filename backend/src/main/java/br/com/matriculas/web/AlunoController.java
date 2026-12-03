package br.com.matriculas.web;

import java.security.Principal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.TipoOpcao;
import br.com.matriculas.service.MatriculaService;
import br.com.matriculas.service.Usuarios;

@RestController
@RequestMapping("/api/aluno")
class AlunoController {

    record Pedido(@NotBlank String ofertaId, @NotNull TipoOpcao tipo) {
    }

    private final MatriculaService servico;
    private final Usuarios usuarios;

    AlunoController(MatriculaService servico, Usuarios usuarios) {
        this.servico = servico;
        this.usuarios = usuarios;
    }

    @GetMapping("/matriculas")
    List<Respostas.Escolha> minhas(Principal eu) {
        return usuarios.buscar(eu.getName(), Aluno.class).ativasNo(servico.curriculoAtual()).stream().map(Respostas.Escolha::de).toList();
    }

    @PostMapping("/matriculas")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.Escolha matricular(Principal eu, @Valid @RequestBody Pedido pedido) {
        return Respostas.Escolha.de(servico.matricular(eu.getName(), pedido.ofertaId(), pedido.tipo()));
    }

    @DeleteMapping("/matriculas/{ofertaId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void cancelar(Principal eu, @PathVariable String ofertaId) {
        servico.cancelar(eu.getName(), ofertaId);
    }
}
