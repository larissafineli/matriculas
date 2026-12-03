package br.com.matriculas.service;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.Matricula;
import java.util.List;

public interface ServicoCobranca {

    void notificar(Aluno aluno, List<Matricula> matriculas);
}
