package br.com.matriculas.web;

import java.security.Principal;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.matriculas.model.Inscrito;
import br.com.matriculas.model.Professor;
import br.com.matriculas.service.MatriculaService;
import br.com.matriculas.service.Usuarios;

@RestController
@RequestMapping("/api")
class ConsultaController {

    private final MatriculaService servico;
    private final Usuarios usuarios;

    ConsultaController(MatriculaService servico, Usuarios usuarios) {
        this.servico = servico;
        this.usuarios = usuarios;
    }

    @GetMapping("/semestre")
    Respostas.Semestre semestre() {
        return Respostas.Semestre.de(servico.curriculoAtual());
    }

    @GetMapping("/professor/turmas")
    List<Respostas.Turma> turmas(Principal eu) {
        Professor professor = usuarios.buscar(eu.getName(), Professor.class);
        return servico.curriculoAtual().getOfertas().stream()
                .filter(o -> o.getProfessor().getId().equals(professor.getId()))
                .map(o -> new Respostas.Turma(Respostas.Oferta.de(o),
                        professor.listarAlunos(o).stream().map(Inscrito::nome).toList()))
                .toList();
    }
}
