// Lógica pura do protótipo AddCyber Suporte, extraída de index.html para ser
// testável de forma isolada (sem depender do DOM). Funciona tanto carregada
// via <script> no navegador (expõe funções em window) quanto via require()
// no Node, para os testes automatizados em tests/logic.test.js.

const gravIcon = {BAIXA:"\u25CF", MEDIA:"\u25B2", ALTA:"\u25C6", CRITICA:"\u2757"};
const gravLabel = {BAIXA:"Baixa", MEDIA:"M\u00e9dia", ALTA:"Alta", CRITICA:"Cr\u00edtica"};
const statusLabel = {ABERTO:"Aberto", EM_ANALISE:"Em an\u00e1lise", RESOLVIDO:"Resolvido"};

// RF02 / RNF02: um chamado só é válido com descrição não vazia e gravidade
// selecionada dentre as reconhecidas pelo sistema.
function validarChamado(desc, grav){
  const descOk = typeof desc === 'string' && desc.trim().length > 0;
  const gravOk = Object.prototype.hasOwnProperty.call(gravLabel, grav);
  return { valido: descOk && gravOk, descOk, gravOk };
}

// RF03: filtra a lista de chamados por gravidade e/ou status; filtro vazio
// ("") significa "sem restrição" para aquele campo.
function filtrarChamados(chamados, gravidade, status){
  return chamados.filter(c =>
    (!gravidade || c.grav === gravidade) && (!status || c.status === status)
  );
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { gravIcon, gravLabel, statusLabel, validarChamado, filtrarChamados };
}
