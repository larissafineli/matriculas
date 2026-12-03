export default function FormCurso({ curso, disciplinas, aoSalvar, aoDesistir }) {
  function enviar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.target)
    aoSalvar({
      id: curso?.id,
      nome: dados.get('nome').trim(),
      creditos: Number(dados.get('creditos')),
      disciplinaIds: dados.getAll('disciplinas'),
    })
  }

  return (
    <form className="adicionar" onSubmit={enviar}>
      <label>{curso ? 'Editando curso' : 'Novo curso'}<input name="nome" defaultValue={curso?.nome} required /></label>
      <label>Créditos<input name="creditos" type="number" min="1" defaultValue={curso?.creditos} required /></label>
      <fieldset>
        <legend>Disciplinas do curso</legend>
        {disciplinas.map((d) => (
          <label key={d.id}>
            <input type="checkbox" name="disciplinas" value={d.id} defaultChecked={curso?.disciplinas.some((x) => x.id === d.id)} />
            {d.nome}
          </label>
        ))}
        {disciplinas.length === 0 && <span className="miudo">Cadastre disciplinas na aba Disciplinas.</span>}
      </fieldset>
      <button className="botao secundario">{curso ? 'Salvar' : 'Adicionar'}</button>
      {curso && <button type="button" className="discreto" onClick={aoDesistir}>Desistir</button>}
    </form>
  )
}
