import { editarOferta } from './itens.js'

export default function EditarOferta({ oferta, estado, setEstado, aoSair }) {
  function salvar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.target)
    setEstado(editarOferta(estado, oferta.id, dados.get('nome').trim(), dados.get('professor')))
    aoSair()
  }

  return (
    <tr>
      <td colSpan={5}>
        <form className="editar" onSubmit={salvar}>
          <label>Disciplina<input name="nome" defaultValue={oferta.nome} required autoFocus /></label>
          <label>Professor
            <select name="professor" defaultValue={oferta.professor}>
              {estado.professores.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <button className="botao">Salvar</button>
          <button type="button" className="botao secundario" onClick={aoSair}>Desistir</button>
        </form>
      </td>
    </tr>
  )
}
