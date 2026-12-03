import { CheckCircle, Plus, X } from '@phosphor-icons/react'
import Ocupacao from '../../componentes/Ocupacao.jsx'
import { LIMITE, MAX_ALUNOS } from '../../regras/limites.js'
import { totalPorTipo } from '../../regras/matricula.js'

const nomes = { OBRIGATORIA: '1ª opção', ALTERNATIVA: 'Alternativa' }
const situacoes = { ATIVA: 'confirmada', CANCELADA: 'cancelada' }

export default function Disciplina({ oferta, estado, aoEscolher, aoDesistir }) {
  const minha = estado.matriculas.find((m) => m.ofertaId === oferta.id)
  const lotada = oferta.alunos.length >= MAX_ALUNOS
  const aberto = estado.periodoAberto

  return (
    <tr>
      <th scope="row">
        {oferta.nome}
        <span className="docente">{oferta.professor}</span>
      </th>
      <td><Ocupacao total={oferta.alunos.length} /></td>
      <td>
        <div className="acoes">
          {!aberto && <span className="miudo">{situacoes[oferta.status]}</span>}
          {minha && <span className="escolha"><CheckCircle size={16} weight="fill" aria-hidden="true" />{nomes[minha.tipo]}</span>}
          {aberto && minha && (
            <button className="botao secundario" onClick={() => aoDesistir(oferta)}>
              <X size={16} aria-hidden="true" />Cancelar
            </button>
          )}
          {aberto && !minha && !lotada && Object.keys(LIMITE).map((tipo) => (
            <button
              key={tipo}
              className={tipo === 'OBRIGATORIA' ? 'botao' : 'botao secundario'}
              aria-label={`${nomes[tipo]} em ${oferta.nome}`}
              disabled={totalPorTipo(estado, tipo) >= LIMITE[tipo]}
              onClick={() => aoEscolher(oferta, tipo)}
            >
              <Plus size={16} aria-hidden="true" />{nomes[tipo]}
            </button>
          ))}
        </div>
      </td>
    </tr>
  )
}
