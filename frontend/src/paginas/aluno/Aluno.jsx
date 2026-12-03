import { useState } from 'react'
import { api } from '../../api/api.js'
import useAcao from '../../api/useAcao.js'
import Aviso from '../../componentes/Aviso.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import { LIMITE } from '../../regras/limites.js'
import { totalPorTipo } from '../../regras/matricula.js'
import Disciplina from './Disciplina.jsx'
import './Aluno.css'

export default function Aluno({ estado, recarregar }) {
  const [mensagem, setMensagem] = useState('')
  const [erro, agir] = useAcao(recarregar)

  async function escolher(oferta, tipo) {
    setMensagem('')
    if (await agir(() => api.post('/aluno/matriculas', { ofertaId: oferta.id, tipo }))) {
      setMensagem(`Prontinho! Você entrou em ${oferta.nome}. A cobrança foi avisada.`)
    }
  }

  async function desistir(oferta) {
    setMensagem('')
    if (await agir(() => api.apagar(`/aluno/matriculas/${oferta.id}`))) {
      setMensagem(`Matrícula em ${oferta.nome} cancelada. A vaga foi liberada.`)
    }
  }

  if (!estado.semestre) {
    return <main className="pagina"><Aviso>A secretaria ainda não gerou o currículo do semestre.</Aviso></main>
  }

  return (
    <main className="pagina">
      <h1>Suas disciplinas · {estado.semestre}</h1>
      <p className="resumo">
        {totalPorTipo(estado, 'OBRIGATORIA')} de {LIMITE.OBRIGATORIA} em 1ª opção,{' '}
        {totalPorTipo(estado, 'ALTERNATIVA')} de {LIMITE.ALTERNATIVA} alternativas
      </p>
      {!estado.periodoAberto && <Aviso>O período de matrículas não está aberto. Agora é só conferir o resultado.</Aviso>}
      {erro && <Aviso role="alert">{erro}</Aviso>}
      <p className="retorno" role="status">{mensagem}</p>
      <Tabela colunas={['Disciplina', 'Inscritos', 'Sua escolha']}>
        {estado.ofertas.map((oferta) => (
          <Disciplina key={oferta.id} oferta={oferta} estado={estado} aoEscolher={escolher} aoDesistir={desistir} />
        ))}
      </Tabela>
    </main>
  )
}
