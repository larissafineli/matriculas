package br.com.matriculas.model;

import java.time.LocalDateTime;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document("matriculas")
public class Matricula {

    @Id
    private String id;
    private TipoOpcao tipo;
    private StatusMatricula status;
    private LocalDateTime data;

    @DocumentReference
    private OfertaDisciplina oferta;

    public void cancelar() {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
