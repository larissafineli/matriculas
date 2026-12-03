import { useState } from 'react'
import { SignOut, UserCircle } from '@phosphor-icons/react'
import Cabecalho from './componentes/Cabecalho.jsx'
import Rodape from './componentes/Rodape.jsx'
import { estadoInicial } from './dados/exemplo.js'
import Aluno from './paginas/aluno/Aluno.jsx'
import Inicio from './paginas/inicio/Inicio.jsx'
import Login from './paginas/login/Login.jsx'
import Professor from './paginas/professor/Professor.jsx'
import Secretaria from './paginas/secretaria/Secretaria.jsx'

const paginas = { aluno: Aluno, professor: Professor, secretaria: Secretaria }
const links = [['#situacoes', 'Situações'], ['#como-funciona', 'Como funciona']]

export default function App() {
  const [usuario, setUsuario] = useState(null)
  const [querEntrar, setQuerEntrar] = useState(false)
  const [estado, setEstado] = useState(estadoInicial)

  function ir(entrar) {
    setQuerEntrar(entrar)
    window.scrollTo(0, 0)
  }

  const Pagina = usuario && paginas[usuario.perfil]
  const naCapa = !usuario && !querEntrar

  return (
    <>
      <Cabecalho links={naCapa ? links : []}>
        {usuario && (
          <>
            <span className="pessoa"><UserCircle size={24} aria-hidden="true" />{usuario.nome}</span>
            <button className="botao secundario" onClick={() => setUsuario(null)}>
              <SignOut size={16} aria-hidden="true" />Sair
            </button>
          </>
        )}
        {!usuario && (
          <button className="botao secundario" onClick={() => ir(!querEntrar)}>
            {querEntrar ? 'Voltar ao início' : 'Entrar'}
          </button>
        )}
      </Cabecalho>
      {usuario && <Pagina usuario={usuario} estado={estado} setEstado={setEstado} />}
      {!usuario && querEntrar && <Login aoEntrar={setUsuario} />}
      {naCapa && <Inicio aoEntrar={() => ir(true)} />}
      <Rodape />
    </>
  )
}
