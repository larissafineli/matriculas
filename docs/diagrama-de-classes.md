# Diagrama de Classes

Versão 3. Azul: usuários. Amarelo: estrutura acadêmica. Lilás: matrícula. Cinza: integração externa.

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
        +definirSenha(String senha) void
        +getPerfil() Perfil
    }
    class Aluno {
        -String numeroMatricula
        +matricular(OfertaDisciplina oferta, TipoOpcao tipo, Curriculo curriculo) Matricula
        +ativas() List~Matricula~
        +ativasNo(Curriculo curriculo) List~Matricula~
        +cancelar(Matricula matricula) void
    }
    class Professor {
        +listarAlunos(OfertaDisciplina oferta) List~Inscrito~
    }
    class Secretaria {
        +gerarCurriculo(Curso curso, String semestre) Curriculo
        +abrirPeriodo(LocalDate inicio, LocalDate fim) PeriodoMatricula
        +encerrarPeriodo(Curriculo curriculo) void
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
        +contem(String ofertaId) boolean
        +exigirAlteravel() void
        +remover(OfertaDisciplina oferta) void
        +exigirSucessor(String novoSemestre) void
    }
    class OfertaDisciplina {
        -String id
        -Long versao
        -StatusOferta status
        +alterar(Disciplina disciplina, Professor professor) void
        +temVaga() boolean
        +inscrever(Inscrito inscrito) void
        +remover(String alunoId) void
        +encerrar() void
    }

    class Matricula {
        -TipoOpcao tipo
        -StatusMatricula status
        -LocalDateTime data
        +cancelar() void
    }
    class PeriodoMatricula {
        -String id
        -LocalDate inicio
        -LocalDate fim
        -boolean encerrado
        +estaAberto() boolean
        +encerrar() void
    }
    class ServicoCobranca {
        <<interface>>
        +notificar(Aluno aluno, List~Matricula~ matriculas) void
    }

    class ServicoCobrancaSimulado

    class Inscrito {
        <<record>>
        String alunoId
        String nome
    }
    class Perfil {
        <<enumeration>>
        ALUNO
        PROFESSOR
        SECRETARIA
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
    Usuario --> Perfil

    Curso "1" o-- "1..*" Disciplina
    Curriculo "*" --> "1" Curso
    Curriculo "1" *-- "0..*" OfertaDisciplina
    Curriculo "1" --> "0..1" PeriodoMatricula
    OfertaDisciplina "*" --> "1" Disciplina
    OfertaDisciplina "*" --> "1" Professor : ministrada por
    OfertaDisciplina "1" *-- "0..60" Inscrito
    Aluno "1" *-- "*" Matricula
    Matricula "*" --> "1" OfertaDisciplina
    ServicoCobranca <|.. ServicoCobrancaSimulado
    Aluno ..> ServicoCobranca : é cobrado por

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
    style Inscrito fill:#ede9fe,stroke:#6d28d9,color:#111827
    style ServicoCobranca fill:#f3f4f6,stroke:#4b5563,color:#111827
    style ServicoCobrancaSimulado fill:#f3f4f6,stroke:#4b5563,color:#111827
```

## Regras representadas

- Cada aluno tem até 4 matrículas obrigatórias e 2 alternativas por semestre.
- Uma oferta aceita no máximo 60 alunos; ao atingir o limite, fica lotada.
- No fim do período, a oferta com menos de 3 alunos é cancelada.
- Quando uma turma é cancelada, as matrículas nela são canceladas e a cobrança é avisada de novo.

## Mudanças da versão 2 para a 3

- Os limites de 4 + 2 passaram a valer por semestre: `matricular` recebe o currículo.
- A turma pode ser editada (`alterar`) e removida (`remover`). Com alunos inscritos, só o professor muda e a remoção é recusada.
- Um novo currículo precisa ser de um semestre posterior, com o período atual encerrado.
- Ajustes para refletir o código: `Matricula` não tem id próprio, o currículo pode não ter turmas nem período, e a cobrança simulada aparece no modelo.

Versões anteriores: [v1](versoes/diagrama-de-classes-v1.md) e [v2](versoes/diagrama-de-classes-v2.md).

## Mudanças da versão 1 para a 2

- A oferta guarda os inscritos (`Inscrito`) e aponta para o professor, o que evita referência circular no banco.
- As matrículas ficam dentro do aluno.
- O curso deixou de listar os currículos; cada currículo aponta para o seu curso.
- `encerrarPeriodo` recebe o currículo, porque precisa encerrar também as turmas.
- `TipoOpcao` guarda o limite de cada tipo.
