import { useState } from 'react'
import { Books, BookOpen, ChalkboardTeacher, GraduationCap, Student } from '@phosphor-icons/react'
import Abas from '../../componentes/Abas.jsx'
import Curriculo from './Curriculo.jsx'
import Cursos from './Cursos.jsx'
import Disciplinas from './Disciplinas.jsx'
import Periodo from './Periodo.jsx'
import Pessoas from './Pessoas.jsx'
import './Secretaria.css'

const abas = [
  { valor: 'curriculo', rotulo: 'Currículo', Icone: BookOpen },
  { valor: 'disciplinas', rotulo: 'Disciplinas', Icone: Books },
  { valor: 'cursos', rotulo: 'Cursos', Icone: GraduationCap },
  { valor: 'professores', rotulo: 'Professores', Icone: ChalkboardTeacher },
  { valor: 'alunos', rotulo: 'Alunos', Icone: Student },
]

export default function Secretaria({ estado, recarregar }) {
  const [aba, setAba] = useState('curriculo')
  const props = { estado, recarregar }

  return (
    <main className="pagina">
      <h1>Secretaria</h1>
      <Periodo {...props} />
      <Abas opcoes={abas} atual={aba} aoMudar={setAba} />
      {aba === 'curriculo' && <Curriculo {...props} />}
      {aba === 'disciplinas' && <Disciplinas {...props} />}
      {aba === 'cursos' && <Cursos {...props} />}
      {(aba === 'professores' || aba === 'alunos') && <Pessoas key={aba} aba={aba} {...props} />}
    </main>
  )
}
