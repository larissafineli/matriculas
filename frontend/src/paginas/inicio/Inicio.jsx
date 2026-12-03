import Caminho from './Caminho.jsx'
import Capa from './Capa.jsx'
import Frase from './Frase.jsx'
import Situacoes from './Situacoes.jsx'
import './Inicio.css'

export default function Inicio({ aoEntrar }) {
  return (
    <main>
      <Capa aoEntrar={aoEntrar} />
      <Frase />
      <Situacoes />
      <Caminho />
    </main>
  )
}
