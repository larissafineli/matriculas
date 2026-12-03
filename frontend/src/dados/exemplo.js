// Dados de exemplo. Serão substituídos pela API quando o banco estiver pronto.
export const usuarios = {
  aluno: { perfil: 'aluno', nome: 'Ana Souza' },
  professor: { perfil: 'professor', nome: 'Carlos Lima' },
  secretaria: { perfil: 'secretaria', nome: 'Secretaria Acadêmica' },
}

const colegas = (n) => Array.from({ length: n }, (_, i) => `Estudante ${i + 1}`)
const oferta = (id, nome, professor, n) => ({ id, nome, professor, alunos: colegas(n), status: 'ABERTA' })

export const estadoInicial = {
  periodoAberto: true,
  ofertas: [
    oferta(1, 'Algoritmos', 'Carlos Lima', 24),
    oferta(2, 'Banco de Dados', 'Marina Alves', 31),
    oferta(3, 'Engenharia de Requisitos', 'Carlos Lima', 2),
    oferta(4, 'Desenvolvimento Web', 'Paulo Reis', 60),
    oferta(5, 'Redes de Computadores', 'Marina Alves', 18),
    oferta(6, 'Interação Humano-Computador', 'Paulo Reis', 12),
    oferta(7, 'Estatística', 'Marina Alves', 1),
  ],
  matriculas: [], // { ofertaId, tipo }
  cursos: [
    { id: 1, nome: 'Engenharia de Software', creditos: 200, disciplinas: ['Algoritmos', 'Banco de Dados'] },
  ],
  professores: ['Carlos Lima', 'Marina Alves', 'Paulo Reis'],
  alunos: ['Ana Souza', 'Bruno Dias', 'Clara Nunes'],
}
