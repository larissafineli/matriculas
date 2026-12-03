package br.com.matriculas.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Document("usuarios")
public abstract class Usuario {

    private static final BCryptPasswordEncoder CODIFICADOR = new BCryptPasswordEncoder();

    @Id
    private String id;
    private String nome;
    @Indexed(unique = true)
    private String login;
    private String senhaHash;

    public boolean autenticar(String senha) {
        return senha != null && senhaHash != null && CODIFICADOR.matches(senha, senhaHash);
    }

    public void definirSenha(String senha) {
        if (senha == null || senha.length() < 8) {
            throw new RegraException("A senha precisa de pelo menos 8 caracteres.");
        }
        senhaHash = CODIFICADOR.encode(senha);
    }

    public abstract Perfil getPerfil();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }
}
