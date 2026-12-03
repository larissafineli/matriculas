import { useState } from 'react'
import AcoesLinha from '../../componentes/AcoesLinha.jsx'
import Ocupacao from '../../componentes/Ocupacao.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import { MIN_ALUNOS } from '../../regras/limites.js'
import EditarOferta from './EditarOferta.jsx'
import { removerOferta } from './itens.js'

const situacoes = { ABERTA: 'aberta', ATIVA: 'confirmada', CANCELADA: 'cancelada' }

export default function Curriculo({ estado, setEstado }) {
  const [editando, setEditando] = useState(null)
  const abaixo = estado.ofertas.filter((o) => o.alunos.length < MIN_ALUNOS).length
  const inscricoes = estado.ofertas.reduce((soma, o) => soma + o.alunos.length, 0)

  return (
    <>
      <p className="sintese">
        {estado.ofertas.length} disciplinas, {inscricoes} inscrições, {abaixo} abaixo do mínimo de {MIN_ALUNOS}.
      </p>
      <Tabela colunas={['Disciplina', 'Professor', 'Inscritos', 'Situação', '']}>
        {estado.ofertas.map((o) => (editando === o.id ? (
          <EditarOferta key={o.id} oferta={o} estado={estado} setEstado={setEstado} aoSair={() => setEditando(null)} />
        ) : (
          <tr key={o.id}>
            <th scope="row">{o.nome}</th>
            <td className="miudo">{o.professor}</td>
            <td><Ocupacao total={o.alunos.length} /></td>
            <td className="miudo">{situacoes[o.status]}</td>
            <td>
              <AcoesLinha
                nome={o.nome}
                aoEditar={() => setEditando(o.id)}
                aoRemover={() => setEstado(removerOferta(estado, o.id))}
              />
            </td>
          </tr>
        )))}
      </Tabela>
    </>
  )
}
