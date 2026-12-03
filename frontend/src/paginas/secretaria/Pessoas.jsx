import { useState } from 'react'
import AcoesLinha from '../../componentes/AcoesLinha.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import { removerPessoa, renomearPessoa, turmasDe } from './itens.js'

export default function Pessoas({ aba, estado, setEstado }) {
  const [editando, setEditando] = useState(null)
  const professores = aba === 'professores'
  const colunas = professores ? ['Nome', 'Turmas', 'Inscritos', ''] : ['Nome', '']

  function salvar(evento, antigo) {
    evento.preventDefault()
    setEstado(renomearPessoa(estado, aba, antigo, new FormData(evento.target).get('nome').trim()))
    setEditando(null)
  }

  return (
    <>
      {professores && <p className="sintese">Quem tem turma no currículo não pode ser removido.</p>}
      <Tabela colunas={colunas}>
        {estado[aba].map((nome) => {
          if (editando === nome) {
            return (
              <tr key={nome}>
                <td colSpan={colunas.length}>
                  <form className="editar" onSubmit={(e) => salvar(e, nome)}>
                    <label>Nome<input name="nome" defaultValue={nome} required autoFocus /></label>
                    <button className="botao">Salvar</button>
                    <button type="button" className="botao secundario" onClick={() => setEditando(null)}>Desistir</button>
                  </form>
                </td>
              </tr>
            )
          }
          const turmas = professores ? turmasDe(estado, nome) : []
          return (
            <tr key={nome}>
              <th scope="row">{nome}</th>
              {professores && <td className="miudo">{turmas.map((t) => t.nome).join(', ') || 'nenhuma'}</td>}
              {professores && <td>{turmas.reduce((soma, t) => soma + t.alunos.length, 0)}</td>}
              <td>
                <AcoesLinha
                  nome={nome}
                  preso={turmas.length > 0}
                  aoEditar={() => setEditando(nome)}
                  aoRemover={() => setEstado(removerPessoa(estado, aba, nome))}
                />
              </td>
            </tr>
          )
        })}
      </Tabela>
    </>
  )
}
