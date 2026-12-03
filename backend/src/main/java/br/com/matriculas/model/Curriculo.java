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

    public String getId() { return id; }
    public String getSemestre() { return semestre; }
    public Curso getCurso() { return curso; }
    public PeriodoMatricula getPeriodo() { return periodo; }
    public void setPeriodo(PeriodoMatricula periodo) { this.periodo = periodo; }
    public List<OfertaDisciplina> getOfertas() { return ofertas; }
}
