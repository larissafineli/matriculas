package br.com.matriculas.model;

import java.time.LocalDateTime;

import org.springframework.data.annotation.PersistenceCreator;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

/** Guardada dentro do documento do aluno. */
public class Matricula {

    private TipoOpcao tipo;
    private StatusMatricula status;
    private LocalDateTime data;

    @DocumentReference
    private OfertaDisciplina oferta;

    @PersistenceCreator
    protected Matricula() {
    }

    public Matricula(OfertaDisciplina oferta, TipoOpcao tipo) {
        this.oferta = oferta;
        this.tipo = tipo;
        this.status = StatusMatricula.ATIVA;
        this.data = LocalDateTime.now();
    }

    public void cancelar() {
        status = StatusMatricula.CANCELADA;
    }

    public TipoOpcao getTipo() { return tipo; }
    public StatusMatricula getStatus() { return status; }
    public LocalDateTime getData() { return data; }
    public OfertaDisciplina getOferta() { return oferta; }
}
