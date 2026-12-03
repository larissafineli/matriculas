import { useState } from 'react'
import Aviso from '../../componentes/Aviso.jsx'
import Ocupacao from '../../componentes/Ocupacao.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import './Professor.css'

export default function Professor({ usuario, estado }) {
  const minhas = estado.ofertas.filter((o) => o.professor === usuario.nome)
  const [id, setId] = useState(minhas[0]?.id)
  const atual = minhas.find((o) => o.id === id) ?? minhas[0]

  if (!atual) return <main className="pagina"><Aviso>Você ainda não tem turmas neste semestre.</Aviso></main>

  return (
    <main className="pagina">
      <h1>Suas turmas</h1>
      <p className="miudo turmas-nota">Escolha uma turma para ver os nomes.</p>
      <Tabela colunas={['Disciplina', 'Inscritos']}>
        {minhas.map((o) => (
          <tr key={o.id} className={o.id === atual.id ? 'selecionada' : undefined}>
            <th scope="row">
              <button className="turma" aria-pressed={o.id === atual.id} onClick={() => setId(o.id)}>{o.nome}</button>
            </th>
            <td><Ocupacao total={o.alunos.length} /></td>
          </tr>
        ))}
      </Tabela>
      <h2 className="turma-titulo">{atual.nome}</h2>
      {atual.status === 'CANCELADA' && <Aviso>Esta turma foi cancelada por não atingir o mínimo.</Aviso>}
      <ol className="nomes">
        {atual.alunos.map((nome) => <li key={nome}>{nome}</li>)}
      </ol>
    </main>
  )
}
