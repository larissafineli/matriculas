# Diagrama de Classes

Versão 1. Azul: usuários. Amarelo: estrutura acadêmica. Lilás: matrícula. Cinza: integração externa.

```mermaid
classDiagram
    direction TB

    class Usuario {
        <<abstract>>
        -String id
        -String nome
        -String login
        -String senhaHash
        +autenticar(String senha) boolean
    }
    class Aluno {
        -String numeroMatricula
        +matricular(OfertaDisciplina oferta, TipoOpcao tipo) Matricula
        +cancelar(Matricula matricula) void
    }
    class Professor {
        +listarAlunos(OfertaDisciplina oferta) List~Aluno~
    }
    class Secretaria {
        +gerarCurriculo(Curso curso, String semestre) Curriculo
        +abrirPeriodo(LocalDate inicio, LocalDate fim) PeriodoMatricula
        +encerrarPeriodo(PeriodoMatricula periodo) void
    }

    class Curso {
        -String id
        -String nome
        -int creditos
    }
    class Disciplina {
        -String id
        -String nome
    }
    class Curriculo {
        -String id
        -String semestre
    }
    class OfertaDisciplina {
        -String id
        -StatusOferta status
        +temVaga() boolean
        +encerrar() void
    }

    class Matricula {
        -String id
        -TipoOpcao tipo
        -StatusMatricula status
        -LocalDateTime data
        +cancelar() void
    }
    class PeriodoMatricula {
        -String id
        -LocalDate inicio
        -LocalDate fim
        +estaAberto() boolean
    }
    class ServicoCobranca {
        <<interface>>
        +notificar(Aluno aluno, List~Matricula~ matriculas) void
    }

    class TipoOpcao {
        <<enumeration>>
        OBRIGATORIA
        ALTERNATIVA
    }
    class StatusMatricula {
        <<enumeration>>
        ATIVA
        CANCELADA
    }
    class StatusOferta {
        <<enumeration>>
        ABERTA
        LOTADA
        ATIVA
        CANCELADA
    }

    Usuario <|-- Aluno
    Usuario <|-- Professor
    Usuario <|-- Secretaria

    Curso "1" o-- "1..*" Disciplina
    Curso "1" --> "*" Curriculo
    Curriculo "1" *-- "1..*" OfertaDisciplina
    Curriculo "1" --> "1" PeriodoMatricula
    OfertaDisciplina "*" --> "1" Disciplina
    Professor "1" --> "*" OfertaDisciplina : leciona
    Aluno "1" --> "*" Matricula
    Matricula "0..60" --> "1" OfertaDisciplina
    Aluno ..> ServicoCobranca : notifica

    Matricula --> TipoOpcao
    Matricula --> StatusMatricula
    OfertaDisciplina --> StatusOferta

    style Usuario fill:#dbeafe,stroke:#1d4ed8,color:#111827
    style Aluno fill:#dbeafe,stroke:#1d4ed8,color:#111827
    style Professor fill:#dbeafe,stroke:#1d4ed8,color:#111827
    style Secretaria fill:#dbeafe,stroke:#1d4ed8,color:#111827
    style Curso fill:#fef3c7,stroke:#b45309,color:#111827
    style Disciplina fill:#fef3c7,stroke:#b45309,color:#111827
    style Curriculo fill:#fef3c7,stroke:#b45309,color:#111827
    style OfertaDisciplina fill:#fef3c7,stroke:#b45309,color:#111827
    style Matricula fill:#ede9fe,stroke:#6d28d9,color:#111827
    style PeriodoMatricula fill:#ede9fe,stroke:#6d28d9,color:#111827
    style ServicoCobranca fill:#f3f4f6,stroke:#4b5563,color:#111827
```

## Regras representadas

- Cada aluno tem até 4 matrículas obrigatórias e 2 alternativas por semestre.
- Uma oferta aceita no máximo 60 alunos; ao atingir o limite, fica lotada.
- No fim do período, a oferta com menos de 3 alunos é cancelada.
