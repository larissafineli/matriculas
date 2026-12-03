package br.com.matriculas.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.matriculas.model.OfertaDisciplina;

public interface OfertaRepository extends MongoRepository<OfertaDisciplina, String> {
}
