import { Plus } from '@phosphor-icons/react'
import { api } from '../../api/api.js'
import useAcao from '../../api/useAcao.js'
import Aviso from '../../componentes/Aviso.jsx'
import Ocupacao from '../../componentes/Ocupacao.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import { MIN_ALUNOS } from '../../regras/limites.js'

const situacoes = { ABERTA: 'aberta', ATIVA: 'confirmada', CANCELADA: 'cancelada' }

export default function Curriculo({ estado, recarregar }) {
  const [erro, agir] = useAcao(recarregar)

  async function gerar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.target)
    await agir(() => api.post('/secretaria/curriculos', { cursoId: dados.get('curso'), semestre: dados.get('semestre').trim() }))
  }

  async function ofertar(evento) {
    evento.preventDefault()
    const formulario = evento.target
    const dados = new FormData(formulario)
    if (await agir(() => api.post('/secretaria/ofertas', { disciplinaId: dados.get('disciplina'), professorId: dados.get('professor') }))) {
      formulario.reset()
    }
  }

  const aviso = erro && <Aviso role="alert">{erro}</Aviso>

  if (!estado.semestre) {
    return (
      <>
        <form className="adicionar" onSubmit={gerar}>
          <label>Curso
            <select name="curso" required>
              {estado.cursos.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
            </select>
          </label>
          <label>Semestre (ex.: 2026-2)<input name="semestre" pattern="\d{4}-[12]" placeholder="2026-2" required /></label>
          <button className="botao secundario"><Plus size={16} aria-hidden="true" />Gerar currículo</button>
        </form>
        {estado.cursos.length === 0 && <p className="sintese">Cadastre disciplinas e um curso antes de gerar o currículo.</p>}
        {aviso}
      </>
    )
  }

  const abaixo = estado.ofertas.filter((o) => o.inscritos < MIN_ALUNOS).length
  const inscricoes = estado.ofertas.reduce((soma, o) => soma + o.inscritos, 0)

  return (
    <>
      <form className="adicionar" onSubmit={ofertar}>
        <label>Disciplina
          <select name="disciplina" required>
            {estado.disciplinas.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}
          </select>
        </label>
        <label>Professor
          <select name="professor" required>
            {estado.professores.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
        </label>
        <button className="botao secundario"><Plus size={16} aria-hidden="true" />Ofertar no semestre</button>
      </form>
      {aviso}
      <p className="sintese">
        {estado.ofertas.length} disciplinas, {inscricoes} inscrições, {abaixo} abaixo do mínimo de {MIN_ALUNOS}.
      </p>
      <Tabela colunas={['Disciplina', 'Professor', 'Inscritos', 'Situação']}>
        {estado.ofertas.map((o) => (
          <tr key={o.id}>
            <th scope="row">{o.nome}</th>
            <td className="miudo">{o.professor}</td>
            <td><Ocupacao total={o.inscritos} /></td>
            <td className="miudo">{situacoes[o.status]}</td>
          </tr>
        ))}
      </Tabela>
    </>
  )
}
