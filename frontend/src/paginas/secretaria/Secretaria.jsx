import { useState } from 'react'
import { BookOpen, ChalkboardTeacher, GraduationCap, Student } from '@phosphor-icons/react'
import Abas from '../../componentes/Abas.jsx'
import Cadastro from './Cadastro.jsx'
import Periodo from './Periodo.jsx'
import './Secretaria.css'

const abas = [
  { valor: 'curriculo', rotulo: 'Currículo', Icone: BookOpen },
  { valor: 'cursos', rotulo: 'Cursos', Icone: GraduationCap },
  { valor: 'professores', rotulo: 'Professores', Icone: ChalkboardTeacher },
  { valor: 'alunos', rotulo: 'Alunos', Icone: Student },
]

export default function Secretaria({ estado, setEstado }) {
  const [aba, setAba] = useState('curriculo')

  return (
    <main className="pagina">
      <h1>Secretaria</h1>
      <Periodo estado={estado} setEstado={setEstado} />
      <Abas opcoes={abas} atual={aba} aoMudar={setAba} />
      <Cadastro key={aba} aba={aba} estado={estado} setEstado={setEstado} />
    </main>
  )
}
