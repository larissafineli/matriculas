package br.com.matriculas;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.repository.UsuarioRepository;

/** O login rápido entra sem senha, mas só a partir do próprio computador. */
@SpringBootTest(properties = { "app.login-rapido=true", "app.transacoes=false",
        "spring.data.mongodb.auto-index-creation=false" })
@AutoConfigureMockMvc
class LoginRapidoTest {

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private UsuarioRepository usuarios;

    @BeforeEach
    void contaDeTeste() {
        Aluno aluno = new Aluno();
        aluno.setId("a1");
        aluno.setNome("Aluno de Teste");
        aluno.setLogin("aluno");
        when(usuarios.findByLogin(anyString())).thenReturn(Optional.empty());
        when(usuarios.findByLogin("aluno")).thenReturn(Optional.of(aluno));
    }

    @Test
    void entraSemSenhaDoProprioComputador() throws Exception {
        mvc.perform(post("/api/login-rapido/aluno").with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.perfil").value("ALUNO"));
    }

    @Test
    void recusaPedidoDeFora() throws Exception {
        mvc.perform(post("/api/login-rapido/aluno").with(csrf()).with(pedido -> {
            pedido.setRemoteAddr("203.0.113.7");
            return pedido;
        })).andExpect(status().isNotFound());
    }
}
