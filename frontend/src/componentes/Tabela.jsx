import './Tabela.css'

export default function Tabela({ colunas, children }) {
  return (
    <div className="rolagem">
      <table className="tabela">
        <thead>
          <tr>{colunas.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
