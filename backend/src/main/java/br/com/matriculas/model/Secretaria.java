package br.com.matriculas.model;

import java.time.LocalDate;

public class Secretaria extends Usuario {

    public Curriculo gerarCurriculo(Curso curso, String semestre) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }

    public PeriodoMatricula abrirPeriodo(LocalDate inicio, LocalDate fim) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }

    public void encerrarPeriodo(PeriodoMatricula periodo) {
        throw new UnsupportedOperationException("Ainda não implementado");
    }
}
