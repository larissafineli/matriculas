import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estadoInicial } from '../../dados/exemplo.js'
import { editarOferta, removerOferta, renomearPessoa, salvarCurso } from './itens.js'

test('renomear professor atualiza as turmas', () => {
  const depois = renomearPessoa(estadoInicial, 'professores', 'Carlos Lima', 'Carlos A. Lima')
  assert.equal(depois.ofertas[0].professor, 'Carlos A. Lima')
})

test('renomear ou remover disciplina atualiza o curso', () => {
  const renomeada = editarOferta(estadoInicial, 1, 'Algoritmos I', 'Carlos Lima')
  assert.deepEqual(renomeada.cursos[0].disciplinas, ['Algoritmos I', 'Banco de Dados'])
  assert.deepEqual(removerOferta(estadoInicial, 1).cursos[0].disciplinas, ['Banco de Dados'])
})

test('não aceita nomes repetidos', () => {
  assert.equal(editarOferta(estadoInicial, 1, 'Banco de Dados', 'Carlos Lima'), estadoInicial)
  const curso = { nome: 'Engenharia de Software', creditos: 10, disciplinas: [] }
  assert.equal(salvarCurso(estadoInicial, curso), estadoInicial)
})
