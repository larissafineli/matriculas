package br.com.matriculas.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import br.com.matriculas.model.Secretaria;
import br.com.matriculas.repository.UsuarioRepository;

/** Cria a primeira conta da secretaria somente quando SECRETARIA_SENHA estiver definida. */
@Configuration
@ConditionalOnProperty(name = "SECRETARIA_SENHA")
public class DadosIniciais {

    @Bean
    ApplicationRunner primeiraConta(UsuarioRepository usuarios, @Value("${SECRETARIA_SENHA}") String senha) {
        return args -> {
            if (usuarios.findByLogin("secretaria").isEmpty()) {
                Secretaria conta = new Secretaria();
                conta.setNome("Secretaria Acadêmica");
                conta.setLogin("secretaria");
                conta.definirSenha(senha);
                usuarios.save(conta);
            }
        };
    }
}
