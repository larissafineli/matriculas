import './Abas.css'

export default function Abas({ opcoes, atual, aoMudar }) {
  return (
    <div className="abas">
      {opcoes.map(({ valor, rotulo, Icone }) => (
        <button key={valor} aria-pressed={valor === atual} onClick={() => aoMudar(valor)}>
          <Icone size={20} aria-hidden="true" />{rotulo}
        </button>
      ))}
    </div>
  )
}
