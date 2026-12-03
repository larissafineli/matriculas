export function adicionar(estado, aba, nome, professor) {
  const jaExiste = aba === 'curriculo' ? estado.ofertas.some((o) => o.nome === nome) : estado[aba].includes(nome)
  if (!nome || jaExiste) return estado
  if (aba !== 'curriculo') return { ...estado, [aba]: [...estado[aba], nome] }

  const id = Math.max(0, ...estado.ofertas.map((o) => o.id)) + 1
  return { ...estado, ofertas: [...estado.ofertas, { id, nome, professor, alunos: [], status: 'ABERTA' }] }
}

export function removerOferta(estado, id) {
  return {
    ...estado,
    ofertas: estado.ofertas.filter((o) => o.id !== id),
    matriculas: estado.matriculas.filter((m) => m.ofertaId !== id),
  }
}

export const removerPessoa = (estado, aba, nome) => ({ ...estado, [aba]: estado[aba].filter((n) => n !== nome) })

export const turmasDe = (estado, professor) => estado.ofertas.filter((o) => o.professor === professor)
