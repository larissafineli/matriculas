import { ArrowRight, Buildings, ChalkboardTeacher, Student } from '@phosphor-icons/react'
import { LIMITE } from '../../regras/limites.js'

const pessoas = [
  [Buildings, 'Secretaria', 'Abre e organiza', ['Cuida de disciplinas, professores e alunos', 'Abre e encerra o período']],
  [Student, 'Aluno', 'Escolhe e ajusta', [`Até ${LIMITE.OBRIGATORIA} em 1ª opção e ${LIMITE.ALTERNATIVA} alternativas`, 'Cancela dentro do período']],
  [ChalkboardTeacher, 'Professor', 'Acompanha a turma', ['Vê quem está matriculado', 'Consulta cada disciplina que leciona']],
]

export default function Caminho() {
  return (
    <section className="pagina" id="como-funciona">
      <p className="chapeu">Como funciona</p>
      <h2 className="titulo">Três pessoas, um semestre.</h2>
      <ol className="pessoas">
        {pessoas.map(([Icone, quem, acao, itens]) => (
          <li key={quem}>
            <p className="quem"><span className="bolha"><Icone size={28} aria-hidden="true" /></span>{quem}</p>
            <h3>{acao}</h3>
            <ul>
              {itens.map((item) => <li key={item}><ArrowRight size={16} aria-hidden="true" />{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
