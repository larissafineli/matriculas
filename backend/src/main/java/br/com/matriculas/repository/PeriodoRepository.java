package br.com.matriculas.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.matriculas.model.PeriodoMatricula;

public interface PeriodoRepository extends MongoRepository<PeriodoMatricula, String> {
}
