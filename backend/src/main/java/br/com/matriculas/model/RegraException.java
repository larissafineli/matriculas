package br.com.matriculas.model;

/** Violação de uma regra de negócio, com mensagem que pode ser mostrada ao usuário. */
public class RegraException extends RuntimeException {

    public RegraException(String mensagem) {
        super(mensagem);
    }
}
