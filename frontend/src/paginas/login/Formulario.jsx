import { useState } from 'react'
import { ArrowRight, Eye, EyeSlash, Lock, User } from '@phosphor-icons/react'
import Aviso from '../../componentes/Aviso.jsx'
import { usuarios } from '../../dados/exemplo.js'

export default function Formulario({ aoEntrar }) {
  const [erro, setErro] = useState('')
  const [visivel, setVisivel] = useState(false)
  const Olho = visivel ? EyeSlash : Eye

  function entrar(evento) {
    evento.preventDefault()
    const login = new FormData(evento.target).get('usuario').trim().toLowerCase()
    if (Object.hasOwn(usuarios, login)) aoEntrar(usuarios[login])
    else setErro('Hmm, não achamos esse usuário. Que tal um dos atalhos abaixo?')
  }

  return (
    <form onSubmit={entrar}>
      <label htmlFor="usuario">Usuário</label>
      <div className="campo">
        <User size={20} aria-hidden="true" />
        <input id="usuario" name="usuario" autoComplete="username" required />
      </div>
      <label htmlFor="senha">Senha</label>
      <div className="campo">
        <Lock size={20} aria-hidden="true" />
        <input id="senha" name="senha" type={visivel ? 'text' : 'password'} autoComplete="current-password" required />
        <button type="button" aria-label={visivel ? 'Esconder senha' : 'Mostrar senha'} onClick={() => setVisivel(!visivel)}>
          <Olho size={20} aria-hidden="true" />
        </button>
      </div>
      {erro && <Aviso role="alert">{erro}</Aviso>}
      <button className="botao">Entrar <ArrowRight size={20} aria-hidden="true" /></button>
    </form>
  )
}
