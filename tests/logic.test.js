const test = require('node:test');
const assert = require('node:assert/strict');
const { validarChamado, filtrarChamados, gravLabel, statusLabel } = require('../js/logic.js');

test('validarChamado: aprova quando descrição e gravidade estão preenchidas', () => {
  const r = validarChamado('Erro 500 ao gerar relatório', 'ALTA');
  assert.equal(r.valido, true);
  assert.equal(r.descOk, true);
  assert.equal(r.gravOk, true);
});

test('validarChamado: reprova quando a descrição está vazia ou só com espaços', () => {
  assert.equal(validarChamado('', 'ALTA').valido, false);
  assert.equal(validarChamado('   ', 'ALTA').valido, false);
});

test('validarChamado: reprova quando a gravidade não é uma das reconhecidas', () => {
  const r = validarChamado('Erro qualquer', 'URGENTISSIMO');
  assert.equal(r.valido, false);
  assert.equal(r.descOk, true);
  assert.equal(r.gravOk, false);
});

test('validarChamado: reprova quando ambos os campos estão vazios', () => {
  const r = validarChamado('', '');
  assert.equal(r.valido, false);
  assert.equal(r.descOk, false);
  assert.equal(r.gravOk, false);
});

const chamadosFicticios = [
  { id: 1, grav: 'CRITICA', status: 'ABERTO' },
  { id: 2, grav: 'ALTA', status: 'EM_ANALISE' },
  { id: 3, grav: 'ALTA', status: 'ABERTO' },
  { id: 4, grav: 'MEDIA', status: 'RESOLVIDO' },
  { id: 5, grav: 'BAIXA', status: 'RESOLVIDO' },
];

test('filtrarChamados: sem filtros, retorna a lista completa', () => {
  const r = filtrarChamados(chamadosFicticios, '', '');
  assert.equal(r.length, 5);
});

test('filtrarChamados: filtra apenas por gravidade', () => {
  const r = filtrarChamados(chamadosFicticios, 'ALTA', '');
  assert.equal(r.length, 2);
  assert.ok(r.every(c => c.grav === 'ALTA'));
});

test('filtrarChamados: filtra apenas por status', () => {
  const r = filtrarChamados(chamadosFicticios, '', 'RESOLVIDO');
  assert.equal(r.length, 2);
  assert.ok(r.every(c => c.status === 'RESOLVIDO'));
});

test('filtrarChamados: combina gravidade e status, podendo não retornar nada', () => {
  const r1 = filtrarChamados(chamadosFicticios, 'ALTA', 'ABERTO');
  assert.equal(r1.length, 1);
  assert.equal(r1[0].id, 3);

  const r2 = filtrarChamados(chamadosFicticios, 'BAIXA', 'ABERTO');
  assert.equal(r2.length, 0);
});

test('mapas de rótulo cobrem todas as gravidades e status usados no protótipo', () => {
  ['BAIXA', 'MEDIA', 'ALTA', 'CRITICA'].forEach(g => assert.ok(gravLabel[g]));
  ['ABERTO', 'EM_ANALISE', 'RESOLVIDO'].forEach(s => assert.ok(statusLabel[s]));
});
