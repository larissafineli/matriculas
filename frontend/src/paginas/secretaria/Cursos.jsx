import { useState } from 'react'
import AcoesLinha from '../../componentes/AcoesLinha.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import FormCurso from './FormCurso.jsx'
import { removerCurso, salvarCurso } from './itens.js'

export default function Cursos({ estado, setEstado }) {
  const [editando, setEditando] = useState(null)

  return (
    <>
      <FormCurso
        key={editando?.id ?? `novo-${estado.cursos.length}`}
        curso={editando}
        disciplinas={estado.ofertas.map((o) => o.nome)}
        aoSalvar={(curso) => {
          setEstado(salvarCurso(estado, curso))
          setEditando(null)
        }}
        aoDesistir={() => setEditando(null)}
      />
      <Tabela colunas={['Curso', 'Créditos', 'Disciplinas', '']}>
        {estado.cursos.map((c) => (
          <tr key={c.id}>
            <th scope="row">{c.nome}</th>
            <td>{c.creditos}</td>
            <td className="miudo">{c.disciplinas.join(', ') || 'nenhuma'}</td>
            <td>
              <AcoesLinha nome={c.nome} aoEditar={() => setEditando(c)} aoRemover={() => setEstado(removerCurso(estado, c.id))} />
            </td>
          </tr>
        ))}
      </Tabela>
    </>
  )
}
