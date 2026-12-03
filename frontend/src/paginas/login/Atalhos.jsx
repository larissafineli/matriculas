import { Buildings, ChalkboardTeacher, Student } from '@phosphor-icons/react'
import { usuarios } from '../../dados/exemplo.js'

const atalhos = [
  ['aluno', 'Aluno', Student],
  ['professor', 'Professor', ChalkboardTeacher],
  ['secretaria', 'Secretaria', Buildings],
]

export default function Atalhos({ aoEntrar }) {
  return (
    <>
      <p className="divisor">ou teste sem senha</p>
      <div className="atalhos">
        {atalhos.map(([perfil, rotulo, Icone]) => (
          <button key={perfil} onClick={() => aoEntrar(usuarios[perfil])}>
            <Icone size={28} aria-hidden="true" />
            {rotulo}
          </button>
        ))}
      </div>
    </>
  )
}
