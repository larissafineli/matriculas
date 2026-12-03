import { useEffect, useState } from 'react'
import { Buildings, ChalkboardTeacher, Student } from '@phosphor-icons/react'
import { api } from '../../api/api.js'

const atalhos = [
  ['aluno', 'Aluno', Student],
  ['professor', 'Professor', ChalkboardTeacher],
  ['secretaria', 'Secretaria', Buildings],
]

// Os cards só aparecem quando o back-end está com o login rápido ligado (APP_LOGIN_RAPIDO=true).
export default function Atalhos({ aoEscolher }) {
  const [contas, setContas] = useState([])

  useEffect(() => {
    api.get('/login-rapido').then(setContas).catch(() => {})
  }, [])

  if (contas.length === 0) return null

  return (
    <>
      <p className="divisor">ou teste sem senha</p>
      <div className="atalhos">
        {atalhos.filter(([login]) => contas.includes(login)).map(([login, rotulo, Icone]) => (
          <button type="button" key={login} onClick={() => aoEscolher(login)}>
            <Icone size={28} aria-hidden="true" />
            {rotulo}
          </button>
        ))}
      </div>
    </>
  )
}
