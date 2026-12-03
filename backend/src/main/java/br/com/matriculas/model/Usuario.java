package br.com.matriculas.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("usuarios")
public abstract class Usuario {

    @Id
    private String id;
    private String nome;
    private String login;
    private String senhaHash;

    public boolean autenticar(String senha) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
