package br.com.matriculas.config;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.MongoDatabaseFactory;
import org.springframework.data.mongodb.MongoTransactionManager;

/** Transações exigem réplica (o Atlas já é). */
@Configuration
public class BancoConfig {

    @Bean
    @ConditionalOnProperty(name = "app.transacoes", havingValue = "true", matchIfMissing = true)
    MongoTransactionManager transacoes(MongoDatabaseFactory fabrica) {
        return new MongoTransactionManager(fabrica);
    }
}
