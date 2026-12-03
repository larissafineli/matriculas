package br.com.matriculas.web;

import java.util.List;

import br.com.matriculas.model.Curriculo;
import br.com.matriculas.model.Curso;
import br.com.matriculas.model.Disciplina;
import br.com.matriculas.model.Matricula;
import br.com.matriculas.model.OfertaDisciplina;
import br.com.matriculas.model.Usuario;

/** Formatos devolvidos pela API. Nunca incluem a senha. */
final class Respostas {

    record Pessoa(String id, String nome, String login, String perfil) {
        static Pessoa de(Usuario u) {
            return new Pessoa(u.getId(), u.getNome(), u.getLogin(), u.getPerfil().name());
        }
    }

    record Oferta(String id, String disciplina, String professor, int inscritos, String status,
            String disciplinaId, String professorId) {
        static Oferta de(OfertaDisciplina o) {
            return new Oferta(o.getId(), o.getDisciplina().getNome(), o.getProfessor().getNome(),
                    o.getInscritos().size(), o.getStatus().name(), o.getDisciplina().getId(), o.getProfessor().getId());
        }
    }

    record Escolha(String ofertaId, String tipo) {
        static Escolha de(Matricula m) {
            return new Escolha(m.getOferta().getId(), m.getTipo().name());
        }
    }

    record Turma(Oferta oferta, List<String> alunos) {
    }

    record Item(String id, String nome) {
        static Item de(Disciplina d) {
            return new Item(d.getId(), d.getNome());
        }
    }

    record CursoDto(String id, String nome, int creditos, List<Item> disciplinas) {
        static CursoDto de(Curso c) {
            return new CursoDto(c.getId(), c.getNome(), c.getCreditos(),
                    c.getDisciplinas().stream().map(Item::de).toList());
        }
    }

    record Semestre(String id, String semestre, boolean periodoAberto, String periodo, List<Oferta> ofertas) {
        static Semestre de(Curriculo c) {
            return new Semestre(c.getId(), c.getSemestre(),
                    c.getPeriodo() != null && c.getPeriodo().estaAberto(),
                    c.getPeriodo() == null ? "SEM_PERIODO" : c.getPeriodo().isEncerrado() ? "ENCERRADO" : "EM_ANDAMENTO",
                    c.getOfertas().stream().map(Oferta::de).toList());
        }
    }
}
