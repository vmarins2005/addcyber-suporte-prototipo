# Roteiro de testes manuais - Protótipo AddCyber Suporte

Testes manuais cobrindo os 3 fluxos do roteiro de validação prática definido
para o MVP, a serem repetidos a cada alteração relevante no protótipo.

## Teste 1 — Consultar resumo inicial (RNF01, RF03)
1. Abrir `index.html` e efetuar login na tela inicial.
2. Verificar que a tela de Resumo é exibida automaticamente após o login.
3. Confirmar que o indicador de chamados críticos é identificável por texto
   e ícone, não apenas pela cor do card.
**Resultado esperado:** navegação chega à tela de Resumo sem erros de console.

## Teste 2 — Registrar um novo chamado (RF01, RF02, RNF02)
1. Ir em "Registrar chamado".
2. Tentar salvar com descrição e gravidade vazias → mensagens de erro devem
   aparecer nos dois campos.
3. Preencher descrição e gravidade e salvar.
**Resultado esperado:** chamado aparece no topo da listagem, com toast de
confirmação anunciado via `aria-live`.

## Teste 3 — Localizar e resolver um chamado antigo (RF03, RNF03)
1. Ir em "Ver todos os chamados".
2. Usar os filtros de gravidade e status (agora com rótulo associado) para
   localizar o chamado mais antigo em aberto.
3. Clicar em "Marcar como resolvido".
**Resultado esperado:** status do chamado muda para "Resolvido" na mesma
tela, sem necessidade de recarregar a página.

## Regressão de acessibilidade
- Navegar por toda a tela de Resumo e Registro usando apenas o teclado (Tab/
  Shift+Tab) e confirmar que o foco é sempre visível (contorno azul).
- Confirmar que os dois `<select>` de filtro têm rótulo lido por leitor de
  tela (adicionado no commit de correção de acessibilidade).
