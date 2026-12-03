import { LockKey, LockKeyOpen } from '@phosphor-icons/react'
import { encerrarPeriodo, reabrirPeriodo } from '../../regras/matricula.js'

export default function Periodo({ estado, setEstado }) {
  const aberto = estado.periodoAberto
  const Icone = aberto ? LockKeyOpen : LockKey

  return (
    <section className="periodo">
      <p className="resumo"><Icone size={24} aria-hidden="true" />{aberto ? 'Matrículas abertas' : 'Matrículas encerradas'}</p>
      <button
        className={aberto ? 'botao' : 'botao secundario'}
        onClick={() => setEstado(aberto ? encerrarPeriodo(estado) : reabrirPeriodo(estado))}
      >
        {aberto ? 'Encerrar período' : 'Reabrir período'}
      </button>
    </section>
  )
}
