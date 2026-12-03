import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estadoInicial } from '../dados/exemplo.js'
import { cancelar, encerrarPeriodo, matricular, totalPorTipo } from './matricula.js'

const entrar = (estado, ids, tipo) => ids.reduce((e, id) => matricular(e, id, 'Ana', tipo), estado)

test('limita a 4 disciplinas em 1ª opção e 2 alternativas', () => {
  assert.equal(totalPorTipo(entrar(estadoInicial, [1, 2, 3, 5, 6], 'OBRIGATORIA'), 'OBRIGATORIA'), 4)
  assert.equal(totalPorTipo(entrar(estadoInicial, [1, 2, 3], 'ALTERNATIVA'), 'ALTERNATIVA'), 2)
})

test('não aceita matrícula em turma lotada', () => {
  assert.equal(matricular(estadoInicial, 4, 'Ana', 'OBRIGATORIA'), estadoInicial)
})

test('cancelar libera a vaga', () => {
  const depois = cancelar(entrar(estadoInicial, [1], 'OBRIGATORIA'), 1, 'Ana')
  assert.equal(depois.matriculas.length, 0)
  assert.equal(depois.ofertas[0].alunos.length, estadoInicial.ofertas[0].alunos.length)
})

test('ao encerrar, turma precisa de 3 alunos', () => {
  const fim = encerrarPeriodo(entrar(estadoInicial, [3], 'OBRIGATORIA'))
  assert.equal(fim.ofertas.find((o) => o.id === 3).status, 'ATIVA')
  assert.equal(fim.ofertas.find((o) => o.id === 7).status, 'CANCELADA')
  assert.equal(matricular(fim, 1, 'Ana', 'OBRIGATORIA'), fim)
})
