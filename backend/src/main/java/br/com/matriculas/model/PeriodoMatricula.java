package br.com.matriculas.model;

import java.time.LocalDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("periodos")
public class PeriodoMatricula {

    @Id
    private String id;
    private LocalDate inicio;
    private LocalDate fim;

    public boolean estaAberto() {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
