import { useState } from 'react'
import Aviso from '../../componentes/Aviso.jsx'
import Tabela from '../../componentes/Tabela.jsx'
import { LIMITE } from '../../regras/limites.js'
import { cancelar, matricular, totalPorTipo } from '../../regras/matricula.js'
import Disciplina from './Disciplina.jsx'
import './Aluno.css'

export default function Aluno({ usuario, estado, setEstado }) {
  const [mensagem, setMensagem] = useState('')

  function escolher(oferta, tipo) {
    setEstado(matricular(estado, oferta.id, usuario.nome, tipo))
    setMensagem(`Prontinho! Você entrou em ${oferta.nome}. A cobrança será avisada (simulação).`)
  }

  function desistir(oferta) {
    setEstado(cancelar(estado, oferta.id, usuario.nome))
    setMensagem(`Matrícula em ${oferta.nome} cancelada. A vaga foi liberada.`)
  }

  return (
    <main className="pagina">
      <h1>Suas disciplinas</h1>
      <p className="resumo">
        {totalPorTipo(estado, 'OBRIGATORIA')} de {LIMITE.OBRIGATORIA} em 1ª opção,{' '}
        {totalPorTipo(estado, 'ALTERNATIVA')} de {LIMITE.ALTERNATIVA} alternativas
      </p>
      {!estado.periodoAberto && <Aviso>O período de matrículas terminou. Agora é só conferir o resultado.</Aviso>}
      <p className="retorno" role="status">{mensagem}</p>
      <Tabela colunas={['Disciplina', 'Inscritos', 'Sua escolha']}>
        {estado.ofertas.map((oferta) => (
          <Disciplina key={oferta.id} oferta={oferta} estado={estado} aoEscolher={escolher} aoDesistir={desistir} />
        ))}
      </Tabela>
    </main>
  )
}
