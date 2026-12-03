package br.com.matriculas;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.time.LocalDate;

import org.junit.jupiter.api.Test;

import br.com.matriculas.model.*;

class RegrasTest {

    private final Professor professor = professor("p1");

    @Test
    void limitaQuatroObrigatoriasEDuasAlternativas() {
        Aluno aluno = aluno("a1");
        for (int i = 0; i < 4; i++) aluno.matricular(oferta("o" + i), TipoOpcao.OBRIGATORIA);
        for (int i = 4; i < 6; i++) aluno.matricular(oferta("o" + i), TipoOpcao.ALTERNATIVA);

        assertThatThrownBy(() -> aluno.matricular(oferta("x"), TipoOpcao.OBRIGATORIA)).isInstanceOf(RegraException.class);
        assertThatThrownBy(() -> aluno.matricular(oferta("y"), TipoOpcao.ALTERNATIVA)).isInstanceOf(RegraException.class);
        assertThat(aluno.ativas()).hasSize(6);
    }

    @Test
    void naoRepeteDisciplina() {
        Aluno aluno = aluno("a1");
        OfertaDisciplina oferta = oferta("o1");
        aluno.matricular(oferta, TipoOpcao.OBRIGATORIA);
        assertThatThrownBy(() -> aluno.matricular(oferta, TipoOpcao.ALTERNATIVA)).isInstanceOf(RegraException.class);
    }

    @Test
    void turmaLotaCom60ECancelamentoLiberaVaga() {
        OfertaDisciplina oferta = oferta("o1");
        Aluno primeiro = aluno("a0");
        Matricula matricula = primeiro.matricular(oferta, TipoOpcao.OBRIGATORIA);
        for (int i = 1; i < 60; i++) aluno("a" + i).matricular(oferta, TipoOpcao.OBRIGATORIA);

        assertThat(oferta.getStatus()).isEqualTo(StatusOferta.LOTADA);
        assertThatThrownBy(() -> aluno("z").matricular(oferta, TipoOpcao.OBRIGATORIA)).isInstanceOf(RegraException.class);
        primeiro.cancelar(matricula);
        assertThat(oferta.temVaga()).isTrue();
    }

    @Test
    void encerramentoExigeTresAlunos() {
        OfertaDisciplina comDois = oferta("o1");
        OfertaDisciplina comTres = oferta("o2");
        for (int i = 0; i < 3; i++) {
            if (i < 2) aluno("a" + i).matricular(comDois, TipoOpcao.OBRIGATORIA);
            aluno("b" + i).matricular(comTres, TipoOpcao.OBRIGATORIA);
        }
        comDois.encerrar();
        comTres.encerrar();
        assertThat(comDois.getStatus()).isEqualTo(StatusOferta.CANCELADA);
        assertThat(comTres.getStatus()).isEqualTo(StatusOferta.ATIVA);
    }

    @Test
    void periodoValeApenasEntreAsDatas() {
        LocalDate hoje = LocalDate.now();
        assertThat(new PeriodoMatricula(hoje, hoje).estaAberto()).isTrue();
        assertThat(new PeriodoMatricula(hoje.plusDays(1), hoje.plusDays(2)).estaAberto()).isFalse();
        assertThatThrownBy(() -> new PeriodoMatricula(hoje, hoje.minusDays(1))).isInstanceOf(RegraException.class);
    }

    @Test
    void senhaFicaComHashEEValidada() {
        Aluno aluno = aluno("a1");
        aluno.definirSenha("senha-de-teste");
        assertThat(aluno.autenticar("senha-de-teste")).isTrue();
        assertThat(aluno.autenticar("outra-senha")).isFalse();
    }

    @Test
    void professorSoVeAPropriaTurma() {
        assertThatThrownBy(() -> professor("p2").listarAlunos(oferta("o1"))).isInstanceOf(RegraException.class);
    }

    private static Aluno aluno(String id) {
        Aluno aluno = new Aluno();
        aluno.setId(id);
        aluno.setNome(id);
        return aluno;
    }

    private static Professor professor(String id) {
        Professor professor = new Professor();
        professor.setId(id);
        return professor;
    }

    private OfertaDisciplina oferta(String id) {
        OfertaDisciplina oferta = new OfertaDisciplina(new Disciplina(), professor);
        oferta.setId(id);
        return oferta;
    }
}
