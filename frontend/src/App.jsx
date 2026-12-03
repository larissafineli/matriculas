import { useState } from 'react'
import { SignOut, UserCircle } from '@phosphor-icons/react'
import Cabecalho from './componentes/Cabecalho.jsx'
import Rodape from './componentes/Rodape.jsx'
import { estadoInicial } from './dados/exemplo.js'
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
  const [estado, setEstado] = useState(estadoInicial)

  const logado = tela === 'painel' && usuario
  const Pagina = logado && paginas[usuario.perfil]
  const noLogin = tela === 'login'
  const naCapa = !logado && !noLogin

  function entrar(pessoa) {
    setUsuario(pessoa)
    ir('painel')
  }

  function sair() {
    setUsuario(null)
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
      {logado && <Pagina usuario={usuario} estado={estado} setEstado={setEstado} />}
      {noLogin && <Login aoEntrar={entrar} />}
      {naCapa && <Inicio aoEntrar={() => ir('login')} />}
      <Rodape />
    </>
  )
}
