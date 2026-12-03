import Boasvindas from './Boasvindas.jsx'
import Atalhos from './Atalhos.jsx'
import Formulario from './Formulario.jsx'
import './Login.css'

export default function Login({ aoEntrar }) {
  return (
    <main className="login">
      <Boasvindas />
      <section className="acesso">
        <div>
          <h2>Entrar na sua conta</h2>
          <Formulario aoEntrar={aoEntrar} />
          <Atalhos aoEntrar={aoEntrar} />
        </div>
      </section>
    </main>
  )
}
