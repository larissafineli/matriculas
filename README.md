# Sistema de Matrículas

> Sistema para uma universidade organizar currículos, disciplinas e matrículas de cada semestre.

## Status do Projeto

| Parte | Situação |
| --- | --- |
| Modelagem (casos de uso, histórias, classes) | Feita |
| Regras de matrícula, login e API no Spring Boot | Feitas e testadas **sem banco real** |
| Telas em React | Protótipo com **dados de exemplo** |
| MongoDB Atlas | Falta configurar |
| Front ligado à API | Falta |
| Sistema de cobranças | Simulado (registro no log) |

Os próximos passos estão em [PENDENCIAS.md](PENDENCIAS.md).

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades Principais](#funcionalidades-principais)
- [Tecnologias](#tecnologias)
- [Diagrama de Casos de Uso](#diagrama-de-casos-de-uso)
- [Histórias de Usuário](#histórias-de-usuário)
- [Como executar os testes](#como-executar-os-testes)
- [Como executar o protótipo](#como-executar-o-protótipo)
- [Autora](#autora)

## Sobre o Projeto

Projeto do Laboratório 03 da disciplina de Desenvolvimento e Integração de Aplicações Web (Engenharia de Software, PUC Minas), com o professor João Paulo Carneiro Aramuni.

A secretaria gera o currículo de cada semestre e mantém os dados de disciplinas, professores e alunos. Os alunos se matriculam durante um período definido, e os professores consultam quem está matriculado em suas disciplinas.

## Funcionalidades Principais

Funcionalidades previstas:

- Login com usuário e senha para alunos, professores e secretaria.
- Cadastro de cursos, disciplinas, professores e alunos.
- Geração do currículo de cada semestre.
- Matrícula em até 4 disciplinas obrigatórias (1ª opção) e 2 optativas (alternativas).
- Cancelamento de matrícula dentro do período.
- Limite de 60 alunos por disciplina.
- Cancelamento da disciplina com menos de 3 alunos ao fim do período.
- Notificação ao sistema de cobranças.
- Consulta dos alunos matriculados pelo professor.

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Linguagem | Java (JDK 25) |
| Back-end | Spring Boot 4.0.x |
| Build e dependências | Apache Maven |
| Front-end | React + Vite |
| Banco de dados | MongoDB Atlas |

## Diagrama de Casos de Uso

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
        curriculo(["Gerar currículo do semestre"]):::secretaria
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
    encerrar -. "extend" .-> periodo

    classDef aluno fill:#dbeafe,stroke:#1d4ed8,color:#111827
    classDef professor fill:#fef3c7,stroke:#b45309,color:#111827
    classDef secretaria fill:#ede9fe,stroke:#6d28d9,color:#111827
    classDef comum fill:#f3f4f6,stroke:#4b5563,color:#111827
```

Diagrama em arquivo separado: [casos de uso](docs/casos-de-uso.md). Veja também o [diagrama de classes](docs/diagrama-de-classes.md).

## Histórias de Usuário

### Acesso

**HU01 – Login**
Como usuário do sistema, quero entrar com usuário e senha para acessar as funções do meu perfil.

- Usuário ou senha incorretos impedem o acesso.
- Cada perfil (aluno, professor, secretaria) vê apenas as próprias funções.

### Secretaria

**HU02 – Cadastros**
Como secretaria, quero manter os dados de cursos, disciplinas, professores e alunos para que a matrícula use informações atualizadas.

- É possível cadastrar, consultar, editar e excluir.
- Cada curso tem nome, número de créditos e disciplinas.

**HU03 – Currículo do semestre**
Como secretaria, quero gerar o currículo de cada semestre para definir as disciplinas ofertadas.

- O currículo pertence a um curso e a um semestre.

**HU04 – Período de matrículas**
Como secretaria, quero definir o período de matrículas para controlar quando os alunos podem se matricular ou cancelar.

- O período tem data de início e de fim.

**HU05 – Encerramento do período**
Como secretaria, quero encerrar o período de matrículas para confirmar quais disciplinas vão ocorrer.

- Disciplina com 3 ou mais alunos fica ativa.
- Disciplina com menos de 3 alunos é cancelada.

### Aluno

**HU06 – Matrícula**
Como aluno, quero me matricular em disciplinas para cursá-las no próximo semestre.

- Só é possível durante o período de matrículas.
- Até 4 disciplinas como 1ª opção e até 2 como alternativas.
- Disciplina com 60 alunos não aceita novas matrículas.

**HU07 – Cancelamento**
Como aluno, quero cancelar uma matrícula para ajustar minhas escolhas.

- Só é possível durante o período de matrículas.
- O cancelamento libera a vaga.

**HU08 – Cobrança**
Como aluno, quero que minha inscrição seja informada ao sistema de cobranças para ser cobrado pelas disciplinas do semestre.

- A notificação é enviada após a inscrição no semestre.

### Professor

**HU09 – Alunos matriculados**
Como professor, quero ver os alunos matriculados em cada disciplina para conhecer minhas turmas.

- O professor escolhe a disciplina e vê a lista de alunos.

## Como executar os testes

É preciso ter o JDK 25 instalado.

```bash
cd backend
./mvnw test
```

Para executar a API é preciso um MongoDB. Copie `backend/.env.example` para `backend/.env`, preencha os valores e rode `./mvnw spring-boot:run`.

## Como executar o protótipo

É preciso ter o Node.js instalado.

```bash
cd frontend
npm install
npm run dev
```

Para testar as regras de matrícula do protótipo: `npm test` dentro de `frontend/`.

Abra o endereço mostrado no terminal, clique em Entrar e use um dos atalhos de aluno, professor ou secretaria. Nesta versão de demonstração a senha não é conferida.

## Autora

**Larissa Fineli** – [@larissafineli](https://github.com/larissafineli)
