# Diagrama de Classes

Versão 3. Azul: usuários. Amarelo: estrutura acadêmica. Lilás: matrícula. Cinza: integração externa.

![Diagrama de classes](uml/classes.svg)

Fonte PlantUML: [classes.puml](uml/classes.puml).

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
