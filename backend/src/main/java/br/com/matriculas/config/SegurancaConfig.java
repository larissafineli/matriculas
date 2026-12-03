package br.com.matriculas.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;

import br.com.matriculas.repository.UsuarioRepository;

@Configuration
public class SegurancaConfig {

    @Bean
    SecurityFilterChain filtros(HttpSecurity http) throws Exception {
        return http
                .csrf(csrf -> csrf.spa())
                .authorizeHttpRequests(r -> r
                        .requestMatchers("/api/login", "/api/login-rapido/**", "/error").permitAll()
                        .requestMatchers("/api/aluno/**").hasRole("ALUNO")
                        .requestMatchers("/api/professor/**").hasRole("PROFESSOR")
                        .requestMatchers("/api/secretaria/**").hasRole("SECRETARIA")
                        .anyRequest().authenticated())
                .exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .logout(l -> l.logoutUrl("/api/logout")
                        .logoutSuccessHandler((req, res, auth) -> res.setStatus(HttpStatus.NO_CONTENT.value())))
                .build();
    }

    @Bean
    SecurityContextRepository contextos() {
        return new HttpSessionSecurityContextRepository();
    }

    @Bean
    AuthenticationManager autenticacao(UsuarioRepository usuarios) {
        var provedor = new AuthenticationProvider() {
            @Override
            public Authentication authenticate(Authentication pedido) {
                String senha = String.valueOf(pedido.getCredentials());
                var usuario = usuarios.findByLogin(pedido.getName())
                        .filter(u -> u.autenticar(senha))
                        .orElseThrow(() -> new BadCredentialsException("Usuário ou senha inválidos"));
                var papel = new SimpleGrantedAuthority("ROLE_" + usuario.getPerfil().name());
                return UsernamePasswordAuthenticationToken.authenticated(usuario.getLogin(), null, List.of(papel));
            }

            @Override
            public boolean supports(Class<?> tipo) {
                return UsernamePasswordAuthenticationToken.class.isAssignableFrom(tipo);
            }
        };
        return new ProviderManager(provedor);
    }
}
