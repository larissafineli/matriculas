import { LockKey, LockKeyOpen } from '@phosphor-icons/react'
import { api } from '../../api/api.js'
import useAcao from '../../api/useAcao.js'
import Aviso from '../../componentes/Aviso.jsx'

export default function Periodo({ estado, recarregar }) {
  const [erro, agir] = useAcao(recarregar)
  const aberto = estado.periodoAberto
  const Icone = aberto ? LockKeyOpen : LockKey

  function abrir(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.target)
    agir(() => api.post('/secretaria/periodo', { inicio: dados.get('inicio'), fim: dados.get('fim') }))
  }

  if (!estado.semestre) return <p className="sintese">Gere o currículo de um semestre para abrir o período de matrículas.</p>

  return (
    <section className="periodo">
      <p className="resumo">
        <Icone size={24} aria-hidden="true" />
        {aberto ? 'Matrículas abertas' : 'Matrículas fechadas'} · {estado.semestre}
        {estado.periodo === 'ENCERRADO' && ' · período encerrado'}
      </p>
      {estado.periodo === 'EM_ANDAMENTO' && (
        <button className="botao" onClick={() => agir(() => api.post('/secretaria/periodo/encerramento'))}>
          Encerrar período
        </button>
      )}
      {estado.periodo === 'SEM_PERIODO' && (
        <form className="adicionar" onSubmit={abrir}>
          <label>Início<input name="inicio" type="date" required /></label>
          <label>Fim<input name="fim" type="date" required /></label>
          <button className="botao">Abrir período</button>
        </form>
      )}
      {erro && <Aviso role="alert">{erro}</Aviso>}
    </section>
  )
}
