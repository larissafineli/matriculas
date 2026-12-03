package br.com.matriculas.model;

public enum TipoOpcao {
    OBRIGATORIA(4),
    ALTERNATIVA(2);

    private final int limite;

    TipoOpcao(int limite) {
        this.limite = limite;
    }

    public int limite() {
        return limite;
    }
}
