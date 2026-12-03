import { useState } from 'react'
import Aviso from '../../componentes/Aviso.jsx'
import Ocupacao from '../../componentes/Ocupacao.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import './Professor.css'

export default function Professor({ estado }) {
  const minhas = estado.turmas
  const [id, setId] = useState(minhas[0]?.oferta.id)
  const atual = minhas.find((t) => t.oferta.id === id) ?? minhas[0]

  if (!atual) return <main className="pagina"><Aviso>Você ainda não tem turmas neste semestre.</Aviso></main>

  return (
    <main className="pagina">
      <h1>Suas turmas · {estado.semestre}</h1>
      <p className="miudo turmas-nota">Escolha uma turma para ver os nomes.</p>
      <Tabela colunas={['Disciplina', 'Inscritos']}>
        {minhas.map(({ oferta }) => (
          <tr key={oferta.id} className={oferta.id === atual.oferta.id ? 'selecionada' : undefined}>
            <th scope="row">
              <button className="turma" aria-pressed={oferta.id === atual.oferta.id} onClick={() => setId(oferta.id)}>
                {oferta.disciplina}
              </button>
            </th>
            <td><Ocupacao total={oferta.inscritos} /></td>
          </tr>
        ))}
      </Tabela>
      <h2 className="turma-titulo">{atual.oferta.disciplina}</h2>
      {atual.oferta.status === 'CANCELADA' && <Aviso>Esta turma foi cancelada por não atingir o mínimo.</Aviso>}
      <ol className="nomes">
        {atual.alunos.map((nome, i) => <li key={`${nome}-${i}`}>{nome}</li>)}
      </ol>
    </main>
  )
}
