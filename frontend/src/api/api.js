// Cliente da API. O proxy do Vite leva /api para o Spring Boot (porta 8080).
export class ErroApi extends Error {
  constructor(status, mensagem) {
    super(mensagem)
    this.status = status
  }
}

const token = () => decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? '')

async function pedir(metodo, caminho, corpo) {
  const cabecalhos = { Accept: 'application/json' }
  if (corpo !== undefined) cabecalhos['Content-Type'] = 'application/json'
  if (metodo !== 'GET') cabecalhos['X-XSRF-TOKEN'] = token()

  const resposta = await fetch(`/api${caminho}`, {
    method: metodo,
    headers: cabecalhos,
    credentials: 'same-origin',
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  })
  if (resposta.status === 204) return null

  const dados = await resposta.json().catch(() => null)
  if (!resposta.ok) {
    const padrao = resposta.status === 400 ? 'Confira os campos preenchidos.' : 'Não foi possível concluir. Tente de novo.'
    throw new ErroApi(resposta.status, dados?.detail && resposta.status !== 400 ? dados.detail : padrao)
  }
  return dados
}

export const api = {
  get: (caminho) => pedir('GET', caminho),
  post: (caminho, corpo = {}) => pedir('POST', caminho, corpo),
  put: (caminho, corpo) => pedir('PUT', caminho, corpo),
  apagar: (caminho) => pedir('DELETE', caminho),
}

// Monta tudo o que as telas precisam, de acordo com o perfil de quem entrou.
export async function carregar(perfil) {
  const estado = {
    semestre: null, periodoAberto: false, periodo: 'SEM_PERIODO', ofertas: [], matriculas: [], turmas: [],
    cursos: [], disciplinas: [], professores: [], alunos: [],
  }
  const semCurriculo = (erro) => {
    if (erro.status !== 422) throw erro
    return null
  }

  const semestre = await api.get('/semestre').catch(semCurriculo)
  if (semestre) {
    estado.semestre = semestre.semestre
    estado.periodoAberto = semestre.periodoAberto
    estado.periodo = semestre.periodo
    estado.ofertas = semestre.ofertas.map((o) => ({
      id: o.id, nome: o.disciplina, professor: o.professor, inscritos: o.inscritos, status: o.status,
      disciplinaId: o.disciplinaId, professorId: o.professorId,
    }))
  }

  if (perfil === 'aluno' && semestre) estado.matriculas = await api.get('/aluno/matriculas')
  if (perfil === 'professor' && semestre) estado.turmas = await api.get('/professor/turmas')
  if (perfil === 'secretaria') {
    ;[estado.cursos, estado.disciplinas, estado.professores, estado.alunos] = await Promise.all([
      api.get('/secretaria/cursos'), api.get('/secretaria/disciplinas'),
      api.get('/secretaria/professores'), api.get('/secretaria/alunos'),
    ])
  }
  return estado
}
