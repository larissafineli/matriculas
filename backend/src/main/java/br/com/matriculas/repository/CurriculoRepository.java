package br.com.matriculas.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.matriculas.model.Curriculo;

public interface CurriculoRepository extends MongoRepository<Curriculo, String> {

    Optional<Curriculo> findFirstByOrderBySemestreDesc();
}
