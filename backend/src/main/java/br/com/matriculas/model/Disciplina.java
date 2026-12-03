package br.com.matriculas.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("disciplinas")
public class Disciplina {

    @Id
    private String id;
    private String nome;
}
