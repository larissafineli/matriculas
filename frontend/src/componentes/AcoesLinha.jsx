import { PencilSimple, Trash } from '@phosphor-icons/react'

export default function AcoesLinha({ nome, preso, aoEditar, aoRemover }) {
  return (
    <div className="acoes">
      <button className="discreto" aria-label={`Editar ${nome}`} onClick={aoEditar}>
        <PencilSimple size={16} aria-hidden="true" />Editar
      </button>
      <button
        className="discreto"
        aria-label={`Remover ${nome}`}
        title={preso ? 'Tem turmas no currículo' : undefined}
        disabled={preso}
        onClick={aoRemover}
      >
        <Trash size={16} aria-hidden="true" />Remover
      </button>
    </div>
  )
}
