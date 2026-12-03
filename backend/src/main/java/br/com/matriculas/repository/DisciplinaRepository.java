package br.com.matriculas.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.matriculas.model.Disciplina;

public interface DisciplinaRepository extends MongoRepository<Disciplina, String> {
}
