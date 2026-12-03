import { CheckCircle, HourglassMedium, ListChecks, UsersThree, XCircle } from '@phosphor-icons/react'
import { MAX_ALUNOS, MIN_ALUNOS } from '../../regras/limites.js'

const caminho = [
  [ListChecks, 'Inscrição feita', 'Você escolheu a disciplina com o período aberto.'],
  [HourglassMedium, 'Aguardando', 'Ainda dá para cancelar enquanto as matrículas não encerram.'],
  [CheckCircle, 'Turma confirmada', `Fechou com pelo menos ${MIN_ALUNOS} alunos e vai acontecer.`],
]

const desvios = [
  [UsersThree, 'Turma lotada', `Chegou a ${MAX_ALUNOS} alunos e não aceita mais ninguém.`],
  [XCircle, 'Turma cancelada', `Terminou o período com menos de ${MIN_ALUNOS} inscritos.`],
]

const Item = ([Icone, titulo, texto]) => (
  <li key={titulo}>
    <span className="bolha"><Icone size={28} aria-hidden="true" /></span>
    <div>
      <h3>{titulo}</h3>
      <p className="miudo">{texto}</p>
    </div>
  </li>
)

export default function Situacoes() {
  return (
    <section className="pagina" id="situacoes">
      <p className="chapeu">Situações</p>
      <h2 className="titulo">Você sempre sabe em que pé está a disciplina.</h2>
      <div className="situacoes">
        <ol className="trilha">{caminho.map(Item)}</ol>
        <div className="desvios">
          <p className="chapeu">Quando sai do caminho</p>
          <ul>{desvios.map(Item)}</ul>
        </div>
      </div>
    </section>
  )
}
