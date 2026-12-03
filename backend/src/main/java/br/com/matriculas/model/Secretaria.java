package br.com.matriculas.model;

import java.time.LocalDate;

public class Secretaria extends Usuario {

    public Curriculo gerarCurriculo(Curso curso, String semestre) {
        return new Curriculo(curso, semestre);
    }

    public PeriodoMatricula abrirPeriodo(LocalDate inicio, LocalDate fim) {
        return new PeriodoMatricula(inicio, fim);
    }

    public void encerrarPeriodo(Curriculo curriculo) {
        if (curriculo.getPeriodo() == null || curriculo.getPeriodo().isEncerrado()) {
            throw new RegraException("Não há período aberto para encerrar.");
        }
        curriculo.getPeriodo().encerrar();
        curriculo.getOfertas().forEach(OfertaDisciplina::encerrar);
    }

    @Override
    public Perfil getPerfil() { return Perfil.SECRETARIA; }
}
