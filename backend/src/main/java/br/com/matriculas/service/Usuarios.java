package br.com.matriculas.service;

import org.springframework.stereotype.Service;

import br.com.matriculas.model.RegraException;
import br.com.matriculas.model.Usuario;
import br.com.matriculas.repository.UsuarioRepository;

@Service
public class Usuarios {

    private final UsuarioRepository repositorio;

    public Usuarios(UsuarioRepository repositorio) {
        this.repositorio = repositorio;
    }

    public <T extends Usuario> T buscar(String login, Class<T> tipo) {
        return repositorio.findByLogin(login).filter(tipo::isInstance).map(tipo::cast)
                .orElseThrow(() -> new RegraException("Usuário não encontrado."));
    }
}
