package br.com.matriculas.model;

import java.time.LocalDate;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.PersistenceCreator;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("periodos")
public class PeriodoMatricula {

    @Id
    private String id;
    private LocalDate inicio;
    private LocalDate fim;
    private boolean encerrado;

    @PersistenceCreator
    protected PeriodoMatricula() {
    }

    public PeriodoMatricula(LocalDate inicio, LocalDate fim) {
        if (inicio == null || fim == null || fim.isBefore(inicio)) {
            throw new RegraException("A data final precisa ser igual ou posterior à inicial.");
        }
        this.inicio = inicio;
        this.fim = fim;
    }

    public boolean estaAberto() {
        LocalDate hoje = LocalDate.now();
        return !encerrado && !hoje.isBefore(inicio) && !hoje.isAfter(fim);
    }

    public void encerrar() {
        encerrado = true;
    }

    public LocalDate getInicio() { return inicio; }
    public LocalDate getFim() { return fim; }
    public boolean isEncerrado() { return encerrado; }
}
