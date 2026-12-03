package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.Version;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document("ofertas")
public class OfertaDisciplina {

    public static final int MAXIMO = 60;
    public static final int MINIMO = 3;

    @Id
    private String id;
    /** Impede que duas matrículas simultâneas ocupem a mesma última vaga. */
    @Version
    private Long versao;
    private StatusOferta status = StatusOferta.ABERTA;

    @DocumentReference
    private Disciplina disciplina;
    @DocumentReference
    private Professor professor;
    private List<Inscrito> inscritos = new ArrayList<>();

    protected OfertaDisciplina() {
    }

    public OfertaDisciplina(Disciplina disciplina, Professor professor) {
        this.disciplina = disciplina;
        this.professor = professor;
    }

    /** Com alunos inscritos só o professor pode mudar. */
    public void alterar(Disciplina novaDisciplina, Professor novoProfessor) {
        if (!inscritos.isEmpty() && !novaDisciplina.getId().equals(disciplina.getId())) {
            throw new RegraException("Essa turma tem alunos inscritos: só o professor pode mudar.");
        }
        disciplina = novaDisciplina;
        professor = novoProfessor;
    }

    public boolean temVaga() {
        return inscritos.size() < MAXIMO;
    }

    public void inscrever(Inscrito inscrito) {
        if (!temVaga()) {
            throw new RegraException("Essa turma está lotada.");
        }
        inscritos.add(inscrito);
        status = temVaga() ? StatusOferta.ABERTA : StatusOferta.LOTADA;
    }

    public void remover(String alunoId) {
        inscritos.removeIf(i -> i.alunoId().equals(alunoId));
        status = StatusOferta.ABERTA;
    }

    public void encerrar() {
        status = inscritos.size() >= MINIMO ? StatusOferta.ATIVA : StatusOferta.CANCELADA;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public StatusOferta getStatus() { return status; }
    public Disciplina getDisciplina() { return disciplina; }
    public Professor getProfessor() { return professor; }
    public void setProfessor(Professor professor) { this.professor = professor; }
    public List<Inscrito> getInscritos() { return inscritos; }
}
