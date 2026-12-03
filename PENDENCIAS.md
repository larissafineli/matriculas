# O que ainda falta

## 1. Criar o banco no MongoDB Atlas

1. Criar uma conta em <https://www.mongodb.com/atlas> e um cluster gratuito.
2. Criar um usuário do banco, com senha.
3. Em **Network Access**, liberar o IP atual.
4. Copiar a string de conexão (`mongodb+srv://...`). Se ela não tiver o nome do banco, acrescentar `/matriculas` antes do `?`.
5. Copiar `backend/.env.example` para `backend/.env` e preencher:
   - `MONGODB_URI`: a string de conexão.
   - `SECRETARIA_SENHA`: senha da primeira conta da secretaria, com 8 caracteres ou mais.

O arquivo `.env` não vai para o GitHub. Nunca coloque senhas em outros arquivos.

## 2. Rodar a API com o banco real

```bash
cd backend
./mvnw spring-boot:run
```

A API ainda **não foi executada com um banco de verdade**. Conferir principalmente:

- [ ] A conta `secretaria` é criada.
- [ ] Cadastros são gravados e lidos de volta (cursos, disciplinas, professores, alunos).
- [ ] Matrícula e cancelamento atualizam o aluno e a turma.
- [ ] Encerrar o período confirma ou cancela as turmas.

## 3. Ligar o front à API

- [ ] Configurar o proxy do Vite para `/api` apontar para `http://localhost:8080`.
- [ ] Fazer o login chamar `POST /api/login`, enviando o token CSRF (`XSRF-TOKEN`).
- [ ] Trocar os dados de `frontend/src/dados/exemplo.js` pelas respostas da API.
- [ ] Remover os atalhos "teste sem senha" ou trocá-los por contas de teste com senha.
- [ ] Mostrar na tela as mensagens de erro que a API devolve.

## 4. Entrega

- [ ] Prints das telas no README.
- [ ] Corrigir os diagramas conforme o feedback em aula, mantendo as versões.
- [ ] Dar acesso ao professor (o repositório está privado).
- [ ] Enviar a URL no Canvas.
- [ ] Preparar a apresentação, comparando o protótipo com os modelos.

## 5. Estudar antes de apresentar

- Regras de negócio: `backend/src/main/java/br/com/matriculas/model/`
- Login e permissões: `backend/src/main/java/br/com/matriculas/config/SegurancaConfig.java`
- Diagrama de classes e o que mudou: `docs/diagrama-de-classes.md`
