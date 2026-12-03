# Diagrama de Casos de Uso

Versão 2. Azul: casos de uso do aluno. Amarelo: do professor. Lilás: da secretaria. Cinza: compartilhados.

```mermaid
flowchart LR
    aluno["Aluno"]:::aluno
    professor["Professor"]:::professor
    secretaria["Secretaria"]:::secretaria
    cobranca["Sistema de Cobranças"]:::comum

    subgraph sistema["Sistema de Matrículas"]
        login(["Fazer login"]):::comum
        matricular(["Matricular-se em disciplinas"]):::aluno
        cancelar(["Cancelar matrícula"]):::aluno
        consultar(["Consultar alunos matriculados"]):::professor
        manter(["Manter disciplinas, professores e alunos"]):::secretaria
        curriculo(["Gerar currículo e turmas do semestre"]):::secretaria
        periodo(["Gerenciar período de matrículas"]):::secretaria
        encerrar(["Encerrar período de matrículas"]):::secretaria
        notificar(["Notificar cobrança"]):::comum
    end

    aluno --- matricular
    aluno --- cancelar
    professor --- consultar
    secretaria --- manter
    secretaria --- curriculo
    secretaria --- periodo
    notificar --- cobranca

    matricular -. "include" .-> login
    cancelar -. "include" .-> login
    consultar -. "include" .-> login
    manter -. "include" .-> login
    curriculo -. "include" .-> login
    periodo -. "include" .-> login
    matricular -. "include" .-> notificar
    cancelar -. "include" .-> notificar
    encerrar -. "include" .-> notificar
    encerrar -. "extend" .-> periodo

    classDef aluno fill:#dbeafe,stroke:#1d4ed8,color:#111827
    classDef professor fill:#fef3c7,stroke:#b45309,color:#111827
    classDef secretaria fill:#ede9fe,stroke:#6d28d9,color:#111827
    classDef comum fill:#f3f4f6,stroke:#4b5563,color:#111827
```

## Mudanças da versão 1 para a 2

- A cobrança também é avisada no cancelamento de matrícula e no encerramento do período, quando uma turma é cancelada.
- A geração do currículo passou a incluir a manutenção das turmas do semestre.

Versão anterior: [casos de uso v1](versoes/casos-de-uso-v1.md).
