import { useState } from 'react'
import { api } from '../../api/api.js'
import useAcao from '../../api/useAcao.js'
import AcoesLinha from '../../componentes/AcoesLinha.jsx'
import Aviso from '../../componentes/Aviso.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import FormCurso from './FormCurso.jsx'

export default function Cursos({ estado, recarregar }) {
  const [erro, agir] = useAcao(recarregar)
  const [editando, setEditando] = useState(null)

  async function salvar(curso) {
    const corpo = { nome: curso.nome, creditos: curso.creditos, disciplinaIds: curso.disciplinaIds }
    const ok = await agir(() => (curso.id ? api.put(`/secretaria/cursos/${curso.id}`, corpo) : api.post('/secretaria/cursos', corpo)))
    if (ok) setEditando(null)
  }

  return (
    <>
      <FormCurso
        key={editando?.id ?? `novo-${estado.cursos.length}`}
        curso={editando}
        disciplinas={estado.disciplinas}
        aoSalvar={salvar}
        aoDesistir={() => setEditando(null)}
      />
      {erro && <Aviso role="alert">{erro}</Aviso>}
      <Tabela colunas={['Curso', 'Créditos', 'Disciplinas', '']}>
        {estado.cursos.map((c) => (
          <tr key={c.id}>
            <th scope="row">{c.nome}</th>
            <td>{c.creditos}</td>
            <td className="miudo">{c.disciplinas.map((d) => d.nome).join(', ') || 'nenhuma'}</td>
            <td>
              <AcoesLinha nome={c.nome} aoEditar={() => setEditando(c)} aoRemover={() => agir(() => api.apagar(`/secretaria/cursos/${c.id}`))} />
            </td>
          </tr>
        ))}
      </Tabela>
    </>
  )
}
