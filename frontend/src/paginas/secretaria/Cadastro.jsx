import { Plus } from '@phosphor-icons/react'
import Curriculo from './Curriculo.jsx'
import Cursos from './Cursos.jsx'
import { adicionar } from './itens.js'
import Pessoas from './Pessoas.jsx'

export default function Cadastro({ aba, estado, setEstado }) {
  if (aba === 'cursos') return <Cursos estado={estado} setEstado={setEstado} />

  function enviar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.target)
    setEstado(adicionar(estado, aba, dados.get('nome').trim(), dados.get('professor')))
    evento.target.reset()
  }

  return (
    <>
      <form className="adicionar" onSubmit={enviar}>
        <label>{aba === 'curriculo' ? 'Nova disciplina' : 'Nome'}<input name="nome" required /></label>
        {aba === 'curriculo' && (
          <label>Professor
            <select name="professor" required>
              {estado.professores.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
        )}
        <button className="botao secundario"><Plus size={16} aria-hidden="true" />Adicionar</button>
      </form>
      {aba === 'curriculo'
        ? <Curriculo estado={estado} setEstado={setEstado} />
        : <Pessoas aba={aba} estado={estado} setEstado={setEstado} />}
    </>
  )
}
