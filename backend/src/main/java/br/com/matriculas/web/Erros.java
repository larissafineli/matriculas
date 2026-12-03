package br.com.matriculas.web;

import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import br.com.matriculas.model.RegraException;

@RestControllerAdvice
class Erros {

    @ExceptionHandler(RegraException.class)
    ProblemDetail regra(RegraException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.UNPROCESSABLE_CONTENT, e.getMessage());
    }

    @ExceptionHandler(AuthenticationException.class)
    ProblemDetail login() {
        return ProblemDetail.forStatusAndDetail(HttpStatus.UNAUTHORIZED, "Usuário ou senha inválidos.");
    }

    @ExceptionHandler(OptimisticLockingFailureException.class)
    ProblemDetail concorrencia() {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, "A turma mudou agora há pouco. Tente de novo.");
    }
}
