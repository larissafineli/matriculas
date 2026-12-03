import Tabela from '../../componentes/Tabela.jsx'
import { removerPessoa, turmasDe } from './itens.js'
import Remover from './Remover.jsx'

export default function Pessoas({ aba, estado, setEstado }) {
  const professores = aba === 'professores'

  return (
    <>
      {professores && <p className="sintese">Quem tem turma no currículo não pode ser removido.</p>}
      <Tabela colunas={professores ? ['Nome', 'Turmas', 'Inscritos', ''] : ['Nome', '']}>
        {estado[aba].map((nome) => {
          const turmas = professores ? turmasDe(estado, nome) : []
          return (
            <tr key={nome}>
              <th scope="row">{nome}</th>
              {professores && <td className="miudo">{turmas.map((t) => t.nome).join(', ') || 'nenhuma'}</td>}
              {professores && <td>{turmas.reduce((soma, t) => soma + t.alunos.length, 0)}</td>}
              <td>
                <Remover nome={nome} preso={turmas.length > 0} aoClicar={() => setEstado(removerPessoa(estado, aba, nome))} />
              </td>
            </tr>
          )
        })}
      </Tabela>
    </>
  )
}
