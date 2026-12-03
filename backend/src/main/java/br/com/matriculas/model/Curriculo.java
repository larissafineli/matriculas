package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.PersistenceCreator;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document("curriculos")
public class Curriculo {

    @Id
    private String id;
    private String semestre;

    @DocumentReference
    private Curso curso;
    @DocumentReference
    private PeriodoMatricula periodo;
    @DocumentReference
    private List<OfertaDisciplina> ofertas = new ArrayList<>();

    @PersistenceCreator
    protected Curriculo() {
    }

    public Curriculo(Curso curso, String semestre) {
        this.curso = curso;
        this.semestre = semestre;
    }

    public boolean contem(String ofertaId) {
        return ofertas.stream().anyMatch(o -> o.getId().equals(ofertaId));
    }

    /** Depois do encerramento as turmas viram resultado e não mudam mais. */
    public void exigirAlteravel() {
        if (periodo != null && periodo.isEncerrado()) {
            throw new RegraException("O período deste semestre já foi encerrado.");
        }
    }

    public void remover(OfertaDisciplina oferta) {
        exigirAlteravel();
        if (!oferta.getInscritos().isEmpty()) {
            throw new RegraException("Essa turma tem alunos inscritos e não pode ser removida.");
        }
        ofertas.removeIf(o -> o.getId().equals(oferta.getId()));
    }

    /** O próximo currículo precisa ser de um semestre posterior, com o período atual resolvido. */
    public void exigirSucessor(String novoSemestre) {
        if (novoSemestre.compareTo(semestre) <= 0) {
            throw new RegraException("O novo semestre precisa ser posterior a " + semestre + ".");
        }
        if (periodo != null && !periodo.isEncerrado()) {
            throw new RegraException("Encerre o período de matrículas de " + semestre + " antes.");
        }
    }

    public String getId() { return id; }
    public String getSemestre() { return semestre; }
    public Curso getCurso() { return curso; }
    public PeriodoMatricula getPeriodo() { return periodo; }
    public void setPeriodo(PeriodoMatricula periodo) { this.periodo = periodo; }
    public List<OfertaDisciplina> getOfertas() { return ofertas; }
}
