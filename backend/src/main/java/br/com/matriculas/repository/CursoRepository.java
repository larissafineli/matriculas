package br.com.matriculas.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.com.matriculas.model.Curso;

public interface CursoRepository extends MongoRepository<Curso, String> {
}
