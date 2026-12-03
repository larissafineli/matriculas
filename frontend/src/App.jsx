import { useCallback, useState } from 'react'
import { SignOut, UserCircle } from '@phosphor-icons/react'
import { api, carregar } from './api/api.js'
import Cabecalho from './componentes/Cabecalho.jsx'
import Rodape from './componentes/Rodape.jsx'
import Aluno from './paginas/aluno/Aluno.jsx'
import useTela from './navegacao/useTela.js'
import Inicio from './paginas/inicio/Inicio.jsx'
import Login from './paginas/login/Login.jsx'
import Professor from './paginas/professor/Professor.jsx'
import Secretaria from './paginas/secretaria/Secretaria.jsx'

const paginas = { aluno: Aluno, professor: Professor, secretaria: Secretaria }
const links = [['#situacoes', 'Situações'], ['#como-funciona', 'Como funciona']]

export default function App() {
  const [usuario, setUsuario] = useState(null)
  const [tela, ir] = useTela()
  const [estado, setEstado] = useState(null)

  const logado = tela === 'painel' && usuario && estado
  const Pagina = logado && paginas[usuario.perfil]
  const noLogin = tela === 'login'
  const naCapa = !logado && !noLogin

  const recarregar = useCallback(async () => {
    if (usuario) setEstado(await carregar(usuario.perfil))
  }, [usuario])

  async function entrar(pessoa) {
    const perfil = pessoa.perfil.toLowerCase()
    setEstado(await carregar(perfil))
    setUsuario({ ...pessoa, perfil })
    ir('painel')
  }

  async function sair() {
    await api.post('/logout').catch(() => {})
    setUsuario(null)
    setEstado(null)
    ir('inicio')
  }

  return (
    <>
      <Cabecalho links={naCapa ? links : []}>
        {logado && (
          <>
            <span className="pessoa"><UserCircle size={24} aria-hidden="true" />{usuario.nome}</span>
            <button className="botao secundario" onClick={sair}>
              <SignOut size={16} aria-hidden="true" />Sair
            </button>
          </>
        )}
        {!logado && (
          <button className="botao secundario" onClick={() => ir(noLogin ? 'inicio' : 'login')}>
            {noLogin ? 'Voltar ao início' : 'Entrar'}
          </button>
        )}
      </Cabecalho>
      {logado && <Pagina usuario={usuario} estado={estado} recarregar={recarregar} />}
      {noLogin && <Login aoEntrar={entrar} />}
      {naCapa && <Inicio aoEntrar={() => ir('login')} />}
      <Rodape />
    </>
  )
}
