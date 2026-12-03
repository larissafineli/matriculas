import { Trash } from '@phosphor-icons/react'

export default function Remover({ nome, preso, aoClicar }) {
  return (
    <div className="acoes">
      <button
        className="discreto"
        aria-label={`Remover ${nome}`}
        title={preso ? 'Tem turmas no currículo' : undefined}
        disabled={preso}
        onClick={aoClicar}
      >
        <Trash size={16} aria-hidden="true" />Remover
      </button>
    </div>
  )
}
