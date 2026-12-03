import { ArrowRight } from '@phosphor-icons/react'
import Grade from './Grade.jsx'

export default function Capa({ aoEntrar }) {
  return (
    <section className="capa">
      <div className="capa-conteudo">
        <div className="capa-texto">
          <h1>Seu semestre começa aqui.</h1>
          <p>Matrículas, turmas e currículo da universidade em um só lugar.</p>
          <button className="botao claro" onClick={aoEntrar}>
            Acessar o sistema <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
        <Grade />
      </div>
    </section>
  )
}
