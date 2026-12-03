import { useState } from 'react'
import { ArrowRight, Eye, EyeSlash, Lock, User } from '@phosphor-icons/react'
import Aviso from '../../componentes/Aviso.jsx'
import { api } from '../../api/api.js'
import Atalhos from './Atalhos.jsx'

export default function Formulario({ aoEntrar }) {
  const [erro, setErro] = useState('')
  const [visivel, setVisivel] = useState(false)
  const Olho = visivel ? EyeSlash : Eye

  async function entrarDireto(login) {
    setErro('')
    try {
      await api.get('/eu').catch(() => {})
      await aoEntrar(await api.post(`/login-rapido/${login}`))
    } catch (e) {
      setErro(e.message)
    }
  }

  async function entrar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.target)
    setErro('')
    try {
      await api.get('/eu').catch(() => {}) // faz o servidor entregar o token CSRF
      const pessoa = await api.post('/login', { login: dados.get('usuario').trim(), senha: dados.get('senha') })
      await aoEntrar(pessoa)
    } catch (e) {
      setErro(e.status === 401 ? 'Usuário ou senha incorretos.' : e.message)
    }
  }

  return (
    <>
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
      <Atalhos aoEscolher={entrarDireto} />
    </>
  )
}
