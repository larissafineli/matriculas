package br.com.matriculas.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.Matricula;

/** Simulação: apenas registra no log o que seria enviado ao sistema de cobranças. */
@Service
public class ServicoCobrancaSimulado implements ServicoCobranca {

    private static final Logger LOG = LoggerFactory.getLogger(ServicoCobrancaSimulado.class);

    @Override
    public void notificar(Aluno aluno, List<Matricula> matriculas) {
        LOG.info("Cobrança (simulada): aluno {} com {} disciplina(s)", aluno.getId(), matriculas.size());
    }
}
