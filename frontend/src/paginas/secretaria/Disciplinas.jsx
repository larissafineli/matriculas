import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import { api } from '../../api/api.js'
import useAcao from '../../api/useAcao.js'
import AcoesLinha from '../../componentes/AcoesLinha.jsx'
import Aviso from '../../componentes/Aviso.jsx'
import Tabela from '../../componentes/Tabela.jsx'

export default function Disciplinas({ estado, recarregar }) {
  const [erro, agir] = useAcao(recarregar)
  const [editando, setEditando] = useState(null)

  async function adicionar(evento) {
    evento.preventDefault()
    const formulario = evento.target
    if (await agir(() => api.post('/secretaria/disciplinas', { nome: new FormData(formulario).get('nome').trim() }))) {
      formulario.reset()
    }
  }

  async function salvar(evento, id) {
    evento.preventDefault()
    const nome = new FormData(evento.target).get('nome').trim()
    if (await agir(() => api.put(`/secretaria/disciplinas/${id}`, { nome }))) setEditando(null)
  }

  return (
    <>
      <form className="adicionar" onSubmit={adicionar}>
        <label>Nova disciplina<input name="nome" required /></label>
        <button className="botao secundario"><Plus size={16} aria-hidden="true" />Adicionar</button>
      </form>
      {erro && <Aviso role="alert">{erro}</Aviso>}
      <Tabela colunas={['Disciplina', '']}>
        {estado.disciplinas.map((d) => (editando === d.id ? (
          <tr key={d.id}>
            <td colSpan={2}>
              <form className="editar" onSubmit={(e) => salvar(e, d.id)}>
                <label>Nome<input name="nome" defaultValue={d.nome} required autoFocus /></label>
                <button className="botao">Salvar</button>
                <button type="button" className="botao secundario" onClick={() => setEditando(null)}>Desistir</button>
              </form>
            </td>
          </tr>
        ) : (
          <tr key={d.id}>
            <th scope="row">{d.nome}</th>
            <td>
              <AcoesLinha nome={d.nome} aoEditar={() => setEditando(d.id)} aoRemover={() => agir(() => api.apagar(`/secretaria/disciplinas/${d.id}`))} />
            </td>
          </tr>
        )))}
      </Tabela>
    </>
  )
}
