# Diagrama de Sequência: matricular-se

```mermaid
%%{init: {"theme": "base", "themeVariables": {"actorBkg": "#ede9fe", "actorBorder": "#6d28d9", "noteBkgColor": "#fef3c7", "primaryColor": "#dbeafe"}}}%%
sequenceDiagram
    actor A as Aluno
    participant T as Tela do aluno
    participant C as AlunoController
    participant S as MatriculaService
    participant AL as aluno : Aluno
    participant O as oferta : OfertaDisciplina
    participant DB as MongoDB Atlas
    participant CB as ServicoCobranca

    A->>T: escolhe a disciplina
    T->>C: POST /api/aluno/matriculas
    C->>S: matricular(login, ofertaId, tipo)
    S->>DB: busca currículo atual e aluno
    alt período fechado ou turma fora do currículo
        S-->>T: 422 com a mensagem
    else período aberto
        S->>AL: matricular(oferta, tipo, curriculo)
        alt disciplina repetida, limite usado ou turma lotada
            AL-->>T: 422 com a mensagem
        else matrícula aceita
            AL->>O: inscrever(inscrito)
            AL-->>S: matricula
            S->>DB: salva oferta e aluno
            S->>CB: notificar(aluno, matrículas do semestre)
            S-->>C: matricula
            C-->>T: 201 Created
            T-->>A: confirma a matrícula
        end
    end
```
