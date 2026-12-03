package br.com.matriculas.model;

import java.util.List;

public class Professor extends Usuario {

    public List<Inscrito> listarAlunos(OfertaDisciplina oferta) {
        if (!oferta.getProfessor().getId().equals(getId())) {
            throw new RegraException("Essa turma é de outro professor.");
        }
        return List.copyOf(oferta.getInscritos());
    }

    @Override
    public Perfil getPerfil() { return Perfil.PROFESSOR; }
}
