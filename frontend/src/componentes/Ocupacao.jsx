import { MAX_ALUNOS, MIN_ALUNOS } from '../regras/limites.js'
import './Ocupacao.css'

export default function Ocupacao({ total }) {
  return (
    <span className="ocupacao">
      {total} de {MAX_ALUNOS}
      {total < MIN_ALUNOS && <span className="nota">faltam {MIN_ALUNOS - total}</span>}
      {total >= MAX_ALUNOS && <span className="nota">lotada</span>}
    </span>
  )
}
