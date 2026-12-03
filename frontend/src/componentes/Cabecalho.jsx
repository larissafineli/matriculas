import { GraduationCap } from '@phosphor-icons/react'
import './Cabecalho.css'

export default function Cabecalho({ links = [], children }) {
  return (
    <header className="cabecalho">
      <div>
        <strong><GraduationCap size={28} weight="fill" aria-hidden="true" />Matrículas</strong>
        <nav aria-label="Principal">
          {links.map(([destino, rotulo]) => <a key={destino} href={destino}>{rotulo}</a>)}
          {children}
        </nav>
      </div>
    </header>
  )
}
