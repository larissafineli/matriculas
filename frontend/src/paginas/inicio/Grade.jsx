import { CheckCircle, CircleDashed } from '@phosphor-icons/react'
import { LIMITE } from '../../regras/limites.js'

const exemplo = {
  OBRIGATORIA: ['Algoritmos', 'Banco de Dados', 'Desenvolvimento Web'],
  ALTERNATIVA: ['Estatística'],
}
const grupos = [['OBRIGATORIA', '1ª opção'], ['ALTERNATIVA', 'Alternativas']]

export default function Grade() {
  return (
    <figure className="grade">
      <figcaption>Sua grade, num exemplo</figcaption>
      {grupos.map(([tipo, rotulo]) => (
        <div key={tipo}>
          <p>{rotulo}: {exemplo[tipo].length} de {LIMITE[tipo]}</p>
          <ul>
            {Array.from({ length: LIMITE[tipo] }, (_, i) => {
              const nome = exemplo[tipo][i]
              const Icone = nome ? CheckCircle : CircleDashed
              return (
                <li key={i} className={nome ? undefined : 'livre'}>
                  <Icone size={20} weight={nome ? 'fill' : 'regular'} aria-hidden="true" />
                  {nome ?? 'Espaço livre'}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </figure>
  )
}
