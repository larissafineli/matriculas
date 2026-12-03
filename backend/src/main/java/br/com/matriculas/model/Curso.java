package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

@Document("cursos")
public class Curso {

    @Id
    private String id;
    private String nome;
    private int creditos;

    @DocumentReference
    private List<Disciplina> disciplinas = new ArrayList<>();

    @DocumentReference
    private List<Curriculo> curriculos = new ArrayList<>();
}
