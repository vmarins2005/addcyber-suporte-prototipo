# AddCyber Suporte - Protótipo MVP

Protótipo navegável (HTML/CSS/JS, sem dependências externas) do MVP de software
desenvolvido como parte da atividade de diagnóstico comunitário (Experiência
Prática - Cruzeiro do Sul / ADS), em parceria com a empresa **AddCyber**
(contato: Altencir Alves da Silva).

## Problema

A AddCyber hoje trata chamados de suporte pós-entrega por três canais
desconectados (e-mail, WhatsApp e monitoramento direto via Grafana), sem uma
visão unificada de volume, gravidade e status dos chamados em aberto.

## Telas do protótipo

1. **Login** — acesso ao sistema (RNF01)
2. **Resumo** — visão consolidada dos chamados por gravidade e status (RF03)
3. **Registrar chamado** — formulário de abertura de um novo chamado,
   com validação de campos obrigatórios (RF01, RF02, RNF02)
4. **Chamados (listagem)** — lista completa com filtros e marcação de
   chamados como resolvidos (RF03, RNF03)

## Como visualizar

Basta abrir o arquivo `index.html` em qualquer navegador — não há backend,
build ou dependências. Os dados exibidos são fictícios, usados apenas como
demonstração.

## Stack planejada para o MVP completo

Java 21 + Spring Boot 3.2 (backend, arquitetura em camadas, padrão Repository,
princípios SOLID) · React 18 + Next.js 14 (frontend) · PostgreSQL.

## Acessibilidade

Gravidade dos chamados nunca depende só de cor (texto + ícone + cor), áreas de
toque mínimas de 44x44px, navegação por teclado com foco visível, contraste
mínimo de 4.5:1.

## Requisitos atendidos neste protótipo

- **RF01 / RF02** — formulário de registro de chamado com validação de
  campos obrigatórios (descrição e gravidade).
- **RF03** — tela de resumo consolidado e listagem completa de chamados.
- **RNF01** — portão de login antes do acesso ao sistema.
- **RNF02** — validação client-side com mensagens de erro por campo.
- **RNF03** — atualização de status (marcar como resolvido) sem recarregar
  a página.
- **Acessibilidade** — gravidade indicada por texto + ícone + cor; foco de
  teclado sempre visível; áreas de toque de ao menos 44x44px; filtros com
  rótulo associado; feedback de ações anunciado via `aria-live`.

Ver `TESTES.md` para o roteiro de testes manuais dos 3 fluxos principais.
