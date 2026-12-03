package br.com.matriculas.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document("ofertas")
public class OfertaDisciplina {

    @Id
    private String id;
    private StatusOferta status;

    @DocumentReference
    private Disciplina disciplina;

    public boolean temVaga() {
        throw new UnsupportedOperationException("Ainda não implementado");
    }

    public void encerrar() {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
