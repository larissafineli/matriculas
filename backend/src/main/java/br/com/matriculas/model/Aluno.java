package br.com.matriculas.model;

import java.util.ArrayList;
import java.util.List;

public class Aluno extends Usuario {

    private String numeroMatricula;
    private List<Matricula> matriculas = new ArrayList<>();

    /** Os limites de 4 + 2 valem por semestre: só contam as matrículas do currículo informado. */
    public Matricula matricular(OfertaDisciplina oferta, TipoOpcao tipo, Curriculo curriculo) {
        if (ativas().stream().anyMatch(m -> m.getOferta().getId().equals(oferta.getId()))) {
            throw new RegraException("Você já está nesta disciplina.");
        }
        long doTipo = ativasNo(curriculo).stream().filter(m -> m.getTipo() == tipo).count();
        if (doTipo >= tipo.limite()) {
            throw new RegraException("Você já usou todas as vagas desse tipo.");
        }
        oferta.inscrever(new Inscrito(getId(), getNome()));
        Matricula matricula = new Matricula(oferta, tipo);
        matriculas.add(matricula);
        return matricula;
    }

    public void cancelar(Matricula matricula) {
        if (!matriculas.contains(matricula)) {
            throw new RegraException("Essa matrícula não é sua.");
        }
        matricula.getOferta().remover(getId());
        matricula.cancelar();
    }

    public List<Matricula> ativas() {
        return matriculas.stream().filter(m -> m.getStatus() == StatusMatricula.ATIVA).toList();
    }

    public List<Matricula> ativasNo(Curriculo curriculo) {
        return ativas().stream().filter(m -> curriculo.contem(m.getOferta().getId())).toList();
    }

    @Override
    public Perfil getPerfil() { return Perfil.ALUNO; }

    public String getNumeroMatricula() { return numeroMatricula; }
    public void setNumeroMatricula(String numeroMatricula) { this.numeroMatricula = numeroMatricula; }
    public List<Matricula> getMatriculas() { return matriculas; }
}
