package br.com.matriculas.model;

/** Cópia mínima do aluno guardada na oferta, para evitar referência circular no banco. */
public record Inscrito(String alunoId, String nome) {
}
