# 🎓 Sistema de Matrículas

> Sistema para uma universidade organizar currículos, disciplinas e matrículas de cada semestre.

![Java](https://img.shields.io/badge/Java-25-b45309) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0-15803d) ![React](https://img.shields.io/badge/React-19-1d4ed8) ![Vite](https://img.shields.io/badge/Vite-8-6d28d9) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-166534)

## 🚧 Status do Projeto

| Parte | Situação |
| --- | --- |
| Modelagem (casos de uso, histórias, classes, arquitetura) | Feita |
| Regras de matrícula, login e API | Feitas, com testes automatizados |
| MongoDB Atlas | Configurado |
| Telas em React ligadas à API | Feitas |
| Sistema de cobranças | Simulado (registro no log) |

## 📚 Índice

- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Diagrama de Casos de Uso](#diagrama-de-casos-de-uso)
- [Histórias de Usuário](#histórias-de-usuário)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autora](#-autora)

## 🔗 Links Úteis

- [Casos de uso](docs/casos-de-uso.md)
- [Diagrama de classes (versão atual)](docs/diagrama-de-classes.md)
- Versões anteriores: [casos de uso v1](docs/versoes/casos-de-uso-v1.md), [classes v1](docs/versoes/diagrama-de-classes-v1.md) e [classes v2](docs/versoes/diagrama-de-classes-v2.md)
- [Arquitetura](docs/arquitetura.md)
- [Pendências](PENDENCIAS.md)

## 📝 Sobre o Projeto

Projeto do Laboratório 03 da disciplina de Desenvolvimento e Integração de Aplicações Web (Engenharia de Software, PUC Minas), com o professor João Paulo Carneiro Aramuni.

A secretaria gera o currículo de cada semestre e mantém os dados de disciplinas, professores e alunos. Os alunos se matriculam durante um período definido, e os professores consultam quem está matriculado em suas disciplinas.

## ✨ Funcionalidades Principais

- Login com usuário e senha para alunos, professores e secretaria.
- Cadastro, edição e exclusão de cursos, disciplinas, professores e alunos.
- Geração do currículo de cada semestre, com inclusão, edição e remoção de turmas.
- Abertura e encerramento do período de matrículas.
- Matrícula em até 4 disciplinas obrigatórias (1ª opção) e 2 optativas (alternativas).
- Cancelamento de matrícula dentro do período.
- Limite de 60 alunos por disciplina.
- Cancelamento da disciplina com menos de 3 alunos ao fim do período.
- Notificação ao sistema de cobranças (simulada).
- Consulta dos alunos matriculados pelo professor.

**Limitações atuais:** turma com alunos inscritos não pode ser removida nem trocar de disciplina; cada currículo tem um único período de matrículas, sem reabertura; as telas trabalham com o currículo mais recente.

## 🛠 Tecnologias Utilizadas

### 💻 Front-end

React e Vite, em JavaScript, com ícones Phosphor.

### 🖥️ Back-end

Java (JDK 25), Spring Boot 4.0.x, Spring Security, Spring Data MongoDB e Apache Maven.

### ⚙️ Infraestrutura

MongoDB Atlas.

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
- Um novo currículo é de um semestre posterior, depois de encerrado o período atual.
- Turma sem alunos pode ser removida; com alunos, só o professor pode mudar.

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

## 🏗 Arquitetura

```mermaid
flowchart LR
    navegador["Navegador<br/>React"]:::front
    vite["Vite<br/>porta 5173<br/>proxy /api"]:::front

    subgraph api["Spring Boot, porta 8080"]
        seguranca["config<br/>segurança e sessão"]:::seguranca
        web["web<br/>controllers REST"]:::back
        service["service<br/>casos de uso"]:::back
        model["model<br/>regras de negócio"]:::dominio
        repository["repository<br/>Spring Data"]:::back
    end

    atlas[("MongoDB Atlas")]:::dados
    cobranca["Sistema de Cobranças<br/>simulado no log"]:::externo

    navegador --> vite --> seguranca --> web
    web --> service
    web --> repository
    service --> model
    service --> repository
    service --> cobranca
    repository --> atlas

    classDef front fill:#dbeafe,stroke:#1d4ed8,color:#111827
    classDef seguranca fill:#fee2e2,stroke:#b91c1c,color:#111827
    classDef back fill:#ede9fe,stroke:#6d28d9,color:#111827
    classDef dominio fill:#fef3c7,stroke:#b45309,color:#111827
    classDef dados fill:#dcfce7,stroke:#15803d,color:#111827
    classDef externo fill:#f3f4f6,stroke:#4b5563,color:#111827
```

## 🔧 Instalação e Execução

### Pré-requisitos

- JDK 25
- Node.js 24
- Um cluster no MongoDB Atlas, com usuário do banco e o seu IP liberado

### 🔑 Variáveis de Ambiente

Copie `backend/.env.example` para `backend/.env` e preencha. O arquivo `.env` não vai para o GitHub.

| Variável | Para que serve |
| --- | --- |
| `MONGODB_URI` | String de conexão do Atlas, com `/matriculas` antes do `?` |
| `SECRETARIA_SENHA` | Senha da primeira conta `secretaria` (8 caracteres ou mais) |

### ⚡ Como Executar a Aplicação

Em um terminal, a API:

```bash
cd backend
./mvnw spring-boot:run
```

Em outro, o front:

```bash
cd frontend
npm install
npm run dev
```

Abra <http://localhost:5173> e entre com o usuário `secretaria`.

Para começar com o banco vazio, cadastre nesta ordem: disciplinas, professores, alunos, curso, currículo, turmas e período de matrículas.

> No Windows 11, o Controle Inteligente de Aplicativos pode bloquear o binário nativo do Vite, com a mensagem `Cannot find native binding`.

## 🚀 Deploy

O projeto não foi publicado. Ele roda localmente, com o banco no MongoDB Atlas.

## 📂 Estrutura de Pastas

```text
backend/src/main/java/br/com/matriculas/
  config/       segurança e conta inicial
  model/        classes do domínio e regras
  repository/   acesso ao MongoDB
  service/      casos de uso
  web/          controllers REST
frontend/src/
  api/          chamadas à API
  componentes/  peças reutilizadas
  paginas/      início, login, aluno, professor e secretaria
docs/           diagramas e prints
```

## 🎥 Demonstração

Os prints usam dados fictícios.

### Página inicial

![Página inicial](docs/prints/inicio.png)

### Login

![Login](docs/prints/login.png)

### Aluno: matrícula

![Aluno: matrícula](docs/prints/aluno.png)

### Professor: alunos da turma

![Professor: alunos da turma](docs/prints/professor.png)

### Secretaria: currículo e período

![Secretaria: currículo e período](docs/prints/secretaria-curriculo.png)

### Secretaria: cadastro de alunos

![Secretaria: cadastro de alunos](docs/prints/secretaria-alunos.png)

## 🧪 Testes

Testes do back-end (regras de negócio e API), que não precisam do banco real:

```bash
cd backend
./mvnw test
```

## 🔗 Documentações utilizadas

- [Spring Boot](https://docs.spring.io/spring-boot/)
- [Spring Data MongoDB](https://docs.spring.io/spring-data/mongodb/reference/)
- [MongoDB Atlas](https://www.mongodb.com/docs/atlas/)
- [React](https://react.dev/)
- [Vite](https://vite.dev/)

## 👥 Autora

**Larissa Fineli** – [@larissafineli](https://github.com/larissafineli)
