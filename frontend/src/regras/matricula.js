// Regras de matrícula em funções puras. Vão migrar para o Spring Boot junto com o banco.
import { LIMITE, MAX_ALUNOS, MIN_ALUNOS } from './limites.js'

export const totalPorTipo = (estado, tipo) => estado.matriculas.filter((m) => m.tipo === tipo).length

const mudarOferta = (ofertas, id, mudar) => ofertas.map((o) => (o.id === id ? { ...o, ...mudar(o) } : o))

export function matricular(estado, ofertaId, nome, tipo) {
  const oferta = estado.ofertas.find((o) => o.id === ofertaId)
  const bloqueado =
    !estado.periodoAberto ||
    !oferta ||
    oferta.alunos.length >= MAX_ALUNOS ||
    estado.matriculas.some((m) => m.ofertaId === ofertaId) ||
    totalPorTipo(estado, tipo) >= LIMITE[tipo]
  if (bloqueado) return estado

  return {
    ...estado,
    matriculas: [...estado.matriculas, { ofertaId, tipo }],
    ofertas: mudarOferta(estado.ofertas, ofertaId, (o) => ({ alunos: [...o.alunos, nome] })),
  }
}

export function cancelar(estado, ofertaId, nome) {
  if (!estado.periodoAberto) return estado
  return {
    ...estado,
    matriculas: estado.matriculas.filter((m) => m.ofertaId !== ofertaId),
    ofertas: mudarOferta(estado.ofertas, ofertaId, (o) => ({ alunos: o.alunos.filter((n) => n !== nome) })),
  }
}

export function encerrarPeriodo(estado) {
  return {
    ...estado,
    periodoAberto: false,
    ofertas: estado.ofertas.map((o) => ({ ...o, status: o.alunos.length >= MIN_ALUNOS ? 'ATIVA' : 'CANCELADA' })),
  }
}

export function reabrirPeriodo(estado) {
  return { ...estado, periodoAberto: true, ofertas: estado.ofertas.map((o) => ({ ...o, status: 'ABERTA' })) }
}
