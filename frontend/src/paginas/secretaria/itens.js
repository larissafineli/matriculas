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
    cursos: estado.cursos.map((c) => ({
      ...c,
      disciplinas: c.disciplinas.filter((d) => d !== estado.ofertas.find((o) => o.id === id)?.nome),
    })),
    matriculas: estado.matriculas.filter((m) => m.ofertaId !== id),
  }
}

export const removerPessoa = (estado, aba, nome) => ({ ...estado, [aba]: estado[aba].filter((n) => n !== nome) })

export const turmasDe = (estado, professor) => estado.ofertas.filter((o) => o.professor === professor)

const trocar = (lista, antigo, novo) => lista.map((x) => (x === antigo ? novo : x))
const repetido = (lista, novo, antigo) => !novo || (novo !== antigo && lista.includes(novo))

export function editarOferta(estado, id, nome, professor) {
  const antiga = estado.ofertas.find((o) => o.id === id)
  if (!antiga || repetido(estado.ofertas.map((o) => o.nome), nome, antiga.nome)) return estado
  return {
    ...estado,
    ofertas: estado.ofertas.map((o) => (o.id === id ? { ...o, nome, professor } : o)),
    cursos: estado.cursos.map((c) => ({ ...c, disciplinas: trocar(c.disciplinas, antiga.nome, nome) })),
  }
}

export function renomearPessoa(estado, aba, antigo, novo) {
  if (repetido(estado[aba], novo, antigo)) return estado
  const base = { ...estado, [aba]: trocar(estado[aba], antigo, novo) }
  if (aba !== 'professores') return base
  return { ...base, ofertas: estado.ofertas.map((o) => (o.professor === antigo ? { ...o, professor: novo } : o)) }
}

export function salvarCurso(estado, curso) {
  const outros = estado.cursos.filter((c) => c.id !== curso.id)
  if (!curso.nome || outros.some((c) => c.nome === curso.nome)) return estado
  const id = curso.id ?? Math.max(0, ...estado.cursos.map((c) => c.id)) + 1
  const novo = { ...curso, id }
  const existe = estado.cursos.some((c) => c.id === id)
  return { ...estado, cursos: existe ? estado.cursos.map((c) => (c.id === id ? novo : c)) : [...estado.cursos, novo] }
}

export const removerCurso = (estado, id) => ({ ...estado, cursos: estado.cursos.filter((c) => c.id !== id) })
