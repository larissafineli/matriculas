package br.com.matriculas;

import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.repository.UsuarioRepository;

/** Testa login e permissões com o banco substituído por um dublê. */
@SpringBootTest(properties = { "app.transacoes=false", "spring.data.mongodb.auto-index-creation=false" })
@AutoConfigureMockMvc
class ApiTest {

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private UsuarioRepository usuarios;

    @BeforeEach
    void contaDeTeste() {
        Aluno aluno = new Aluno();
        aluno.setId("a1");
        aluno.setNome("Aluno de Teste");
        aluno.setLogin("teste");
        aluno.definirSenha("senha-de-teste");
        when(usuarios.findByLogin("teste")).thenReturn(Optional.of(aluno));
    }

    @Test
    void loginComSenhaCertaNaoDevolveASenha() throws Exception {
        entrar("senha-de-teste").andExpect(status().isOk())
                .andExpect(jsonPath("$.perfil").value("ALUNO"))
                .andExpect(jsonPath("$.senhaHash").doesNotExist());
    }

    @Test
    void loginComSenhaErradaENegado() throws Exception {
        entrar("senha-errada").andExpect(status().isUnauthorized());
    }

    @Test
    void semLoginNaoAcessa() throws Exception {
        mvc.perform(get("/api/eu")).andExpect(status().isUnauthorized());
    }

    @Test
    void alunoNaoAcessaAreaDaSecretaria() throws Exception {
        mvc.perform(get("/api/secretaria/alunos").with(user("teste").roles("ALUNO")))
                .andExpect(status().isForbidden());
    }

    private org.springframework.test.web.servlet.ResultActions entrar(String senha) throws Exception {
        return mvc.perform(post("/api/login").with(csrf()).contentType(MediaType.APPLICATION_JSON)
                .content("{\"login\":\"teste\",\"senha\":\"" + senha + "\"}"));
    }
}
