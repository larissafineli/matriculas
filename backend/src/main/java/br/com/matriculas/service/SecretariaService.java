package br.com.matriculas.service;

import java.time.LocalDate;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.Curriculo;
import br.com.matriculas.model.Curso;
import br.com.matriculas.model.Disciplina;
import br.com.matriculas.model.OfertaDisciplina;
import br.com.matriculas.model.PeriodoMatricula;
import br.com.matriculas.model.Professor;
import br.com.matriculas.model.RegraException;
import br.com.matriculas.model.Secretaria;
import br.com.matriculas.model.StatusOferta;
import br.com.matriculas.repository.CurriculoRepository;
import br.com.matriculas.repository.CursoRepository;
import br.com.matriculas.repository.OfertaRepository;
import br.com.matriculas.repository.PeriodoRepository;
import br.com.matriculas.repository.UsuarioRepository;

@Service
public class SecretariaService {

    private final Usuarios usuarios;
    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursos;
    private final CurriculoRepository curriculos;
    private final PeriodoRepository periodos;
    private final OfertaRepository ofertas;
    private final MatriculaService matriculas;

    public SecretariaService(Usuarios usuarios, UsuarioRepository usuarioRepository, CursoRepository cursos,
            CurriculoRepository curriculos, PeriodoRepository periodos, OfertaRepository ofertas,
            MatriculaService matriculas) {
        this.usuarios = usuarios;
        this.usuarioRepository = usuarioRepository;
        this.cursos = cursos;
        this.curriculos = curriculos;
        this.periodos = periodos;
        this.ofertas = ofertas;
        this.matriculas = matriculas;
    }

    public Curriculo gerarCurriculo(String login, String cursoId, String semestre) {
        Curso curso = cursos.findById(cursoId).orElseThrow(() -> new RegraException("Curso não encontrado."));
        curriculos.findFirstByOrderBySemestreDesc().ifPresent(atual -> atual.exigirSucessor(semestre));
        return curriculos.save(usuarios.buscar(login, Secretaria.class).gerarCurriculo(curso, semestre));
    }

    @Transactional
    public OfertaDisciplina editarOferta(String ofertaId, Disciplina disciplina, Professor professor) {
        Curriculo curriculo = matriculas.curriculoAtual();
        curriculo.exigirAlteravel();
        OfertaDisciplina oferta = ofertaDo(curriculo, ofertaId);
        oferta.alterar(disciplina, professor);
        return ofertas.save(oferta);
    }

    @Transactional
    public void removerOferta(String ofertaId) {
        Curriculo curriculo = matriculas.curriculoAtual();
        OfertaDisciplina oferta = ofertaDo(curriculo, ofertaId);
        curriculo.remover(oferta);
        ofertas.delete(oferta);
        curriculos.save(curriculo);
    }

    private OfertaDisciplina ofertaDo(Curriculo curriculo, String ofertaId) {
        return curriculo.getOfertas().stream().filter(o -> o.getId().equals(ofertaId)).findFirst()
                .orElseThrow(() -> new RegraException("Essa turma não está no currículo atual."));
    }

    @Transactional
    public Curriculo abrirPeriodo(String login, LocalDate inicio, LocalDate fim) {
        Curriculo curriculo = matriculas.curriculoAtual();
        if (curriculo.getPeriodo() != null) {
            throw new RegraException("Este currículo já teve um período de matrículas.");
        }
        PeriodoMatricula periodo = usuarios.buscar(login, Secretaria.class).abrirPeriodo(inicio, fim);
        curriculo.setPeriodo(periodos.save(periodo));
        return curriculos.save(curriculo);
    }

    @Transactional
    public Curriculo encerrarPeriodo(String login) {
        Curriculo curriculo = matriculas.curriculoAtual();
        usuarios.buscar(login, Secretaria.class).encerrarPeriodo(curriculo);
        periodos.save(curriculo.getPeriodo());
        ofertas.saveAll(curriculo.getOfertas());
        cancelarMatriculasDasTurmasCanceladas(curriculo);
        return curriculo;
    }

    /** Turma cancelada não pode ser cobrada: cancela as matrículas e avisa a cobrança. */
    private void cancelarMatriculasDasTurmasCanceladas(Curriculo curriculo) {
        var canceladas = curriculo.getOfertas().stream()
                .filter(o -> o.getStatus() == StatusOferta.CANCELADA)
                .map(OfertaDisciplina::getId).toList();
        usuarioRepository.findAll().stream()
                .filter(Aluno.class::isInstance).map(Aluno.class::cast)
                .forEach(aluno -> matriculas.cancelarPorTurmaCancelada(aluno, canceladas));
    }
}
