package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

public class Professor extends Usuario {

    @DocumentReference
    private List<OfertaDisciplina> ofertas = new ArrayList<>();

    public List<Aluno> listarAlunos(OfertaDisciplina oferta) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
