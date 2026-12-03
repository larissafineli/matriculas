import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import { api } from '../../api/api.js'
import useAcao from '../../api/useAcao.js'
import AcoesLinha from '../../componentes/AcoesLinha.jsx'
import Aviso from '../../componentes/Aviso.jsx'
import Tabela from '../../componentes/Tabela.jsx'

const corpo = (dados) => ({
  nome: dados.get('nome').trim(),
  login: dados.get('login').trim(),
  senha: dados.get('senha'),
})

export default function Pessoas({ aba, estado, recarregar }) {
  const [erro, agir] = useAcao(recarregar)
  const [editando, setEditando] = useState(null)

  async function adicionar(evento) {
    evento.preventDefault()
    const formulario = evento.target
    if (await agir(() => api.post(`/secretaria/${aba}`, corpo(new FormData(formulario))))) formulario.reset()
  }

  async function salvar(evento, id) {
    evento.preventDefault()
    if (await agir(() => api.put(`/secretaria/pessoas/${id}`, corpo(new FormData(evento.target))))) setEditando(null)
  }

  return (
    <>
      <form className="adicionar" onSubmit={adicionar}>
        <label>Nome<input name="nome" required /></label>
        <label>Login<input name="login" autoComplete="off" required /></label>
        <label>Senha (8+ caracteres)<input name="senha" type="password" minLength="8" autoComplete="new-password" required /></label>
        <button className="botao secundario"><Plus size={16} aria-hidden="true" />Adicionar</button>
      </form>
      {erro && <Aviso role="alert">{erro}</Aviso>}
      <Tabela colunas={['Nome', 'Login', '']}>
        {estado[aba].map((p) => (editando === p.id ? (
          <tr key={p.id}>
            <td colSpan={3}>
              <form className="editar" onSubmit={(e) => salvar(e, p.id)}>
                <label>Nome<input name="nome" defaultValue={p.nome} required autoFocus /></label>
                <label>Login<input name="login" defaultValue={p.login} required /></label>
                <label>Nova senha (opcional)<input name="senha" type="password" minLength="8" autoComplete="new-password" /></label>
                <button className="botao">Salvar</button>
                <button type="button" className="botao secundario" onClick={() => setEditando(null)}>Desistir</button>
              </form>
            </td>
          </tr>
        ) : (
          <tr key={p.id}>
            <th scope="row">{p.nome}</th>
            <td className="miudo">{p.login}</td>
            <td>
              <AcoesLinha nome={p.nome} aoEditar={() => setEditando(p.id)} aoRemover={() => agir(() => api.apagar(`/secretaria/pessoas/${p.id}`))} />
            </td>
          </tr>
        )))}
      </Tabela>
    </>
  )
}
