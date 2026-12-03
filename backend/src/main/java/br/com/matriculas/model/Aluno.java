package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;
import org.springframework.data.mongodb.core.mapping.DocumentReference;

public class Aluno extends Usuario {

    private String numeroMatricula;

    @DocumentReference
    private List<Matricula> matriculas = new ArrayList<>();

    public Matricula matricular(OfertaDisciplina oferta, TipoOpcao tipo) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }

    public void cancelar(Matricula matricula) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
