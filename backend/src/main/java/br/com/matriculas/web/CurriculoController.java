package br.com.matriculas.web;

import java.security.Principal;
import java.time.LocalDate;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import br.com.matriculas.model.Curriculo;
import br.com.matriculas.model.Disciplina;
import br.com.matriculas.model.OfertaDisciplina;
import br.com.matriculas.model.Professor;
import br.com.matriculas.model.RegraException;
import br.com.matriculas.repository.CurriculoRepository;
import br.com.matriculas.repository.DisciplinaRepository;
import br.com.matriculas.repository.OfertaRepository;
import br.com.matriculas.repository.UsuarioRepository;
import br.com.matriculas.service.MatriculaService;
import br.com.matriculas.service.SecretariaService;

@RestController
@RequestMapping("/api/secretaria")
class CurriculoController {

    record CurriculoForm(@NotBlank String cursoId, @Pattern(regexp = "\\d{4}-[12]") @NotNull String semestre) {
    }

    record OfertaForm(@NotBlank String disciplinaId, @NotBlank String professorId) {
    }

    record PeriodoForm(@NotNull LocalDate inicio, @NotNull LocalDate fim) {
    }

    private final SecretariaService servico;
    private final MatriculaService matriculas;
    private final CurriculoRepository curriculos;
    private final DisciplinaRepository disciplinas;
    private final OfertaRepository ofertas;
    private final UsuarioRepository usuarios;

    CurriculoController(SecretariaService servico, MatriculaService matriculas, CurriculoRepository curriculos,
            DisciplinaRepository disciplinas, OfertaRepository ofertas, UsuarioRepository usuarios) {
        this.servico = servico;
        this.matriculas = matriculas;
        this.curriculos = curriculos;
        this.disciplinas = disciplinas;
        this.ofertas = ofertas;
        this.usuarios = usuarios;
    }

    @PostMapping("/curriculos")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.Semestre gerar(Principal eu, @Valid @RequestBody CurriculoForm form) {
        return Respostas.Semestre.de(servico.gerarCurriculo(eu.getName(), form.cursoId(), form.semestre()));
    }

    @PostMapping("/ofertas")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.Oferta ofertar(@Valid @RequestBody OfertaForm form) {
        Curriculo curriculo = matriculas.curriculoAtual();
        curriculo.exigirAlteravel();
        OfertaDisciplina oferta = ofertas.save(new OfertaDisciplina(disciplina(form), professor(form)));
        curriculo.getOfertas().add(oferta);
        curriculos.save(curriculo);
        return Respostas.Oferta.de(oferta);
    }

    @PutMapping("/ofertas/{id}")
    Respostas.Oferta editar(@PathVariable String id, @Valid @RequestBody OfertaForm form) {
        return Respostas.Oferta.de(servico.editarOferta(id, disciplina(form), professor(form)));
    }

    @DeleteMapping("/ofertas/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void remover(@PathVariable String id) {
        servico.removerOferta(id);
    }

    private Disciplina disciplina(OfertaForm form) {
        return disciplinas.findById(form.disciplinaId())
                .orElseThrow(() -> new RegraException("Disciplina não encontrada."));
    }

    private Professor professor(OfertaForm form) {
        return usuarios.findById(form.professorId())
                .filter(Professor.class::isInstance).map(Professor.class::cast)
                .orElseThrow(() -> new RegraException("Professor não encontrado."));
    }

    @PostMapping("/periodo")
    Respostas.Semestre abrir(Principal eu, @Valid @RequestBody PeriodoForm form) {
        return Respostas.Semestre.de(servico.abrirPeriodo(eu.getName(), form.inicio(), form.fim()));
    }

    @PostMapping("/periodo/encerramento")
    Respostas.Semestre encerrar(Principal eu) {
        return Respostas.Semestre.de(servico.encerrarPeriodo(eu.getName()));
    }
}
