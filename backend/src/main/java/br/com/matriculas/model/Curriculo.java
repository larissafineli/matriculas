package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document("curriculos")
public class Curriculo {

    @Id
    private String id;
    private String semestre;

    @DocumentReference
    private PeriodoMatricula periodo;

    @DocumentReference
    private List<OfertaDisciplina> ofertas = new ArrayList<>();
}
