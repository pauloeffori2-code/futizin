# WORLDTOUCH 2.0 — edição pessoal local

Jogo exclusivamente pessoal e local, para um único usuário. Não há versão online de jogo, hospedagem, contas ou multiplayer previstos. O GitHub é usado somente para versionar o código-fonte; o repositório está público e deve ser tornado privado pelo proprietário se desejar restringir o acesso ao código.

## Jogar no Windows

Baixe a branch `worldtouch-2-rebuild` como ZIP, extraia e execute `JOGAR_LOCAL.bat`. O servidor PowerShell serve a aplicação exclusivamente em http://127.0.0.1:8765/. Não precisa instalar Node, Python ou banco de dados para jogar. Veja [JOGAR_LOCAL.md](JOGAR_LOCAL.md) para backups, atualização e packs gráficos. Não limpe os dados do navegador sem exportar seus saves.

## Universo e dados

- Base offline 2.2: 1.203 clubes em 65 campeonatos de 50 associações nacionais, 21.838 identidades de atletas importadas. 842 clubes possuem algum registro real; 789 possuem ao menos 16 atletas importados e um goleiro. Outros atletas são gerados na carreira e identificados como GER; não representam futebolistas reais.
- Brasil: todos os 156 clubes das Séries A–D possuem registros de participação em 2026: Série A 626 atletas, Série B 609, Série C 586, Série D 2.139. As dez associações da CONMEBOL estão representadas na primeira divisão. Foram acrescentadas competições europeias e asiáticas; consulte a cobertura no jogo. País é a associação da liga, não necessariamente a sede de todos os clubes.
- O catálogo factual de setembro de 2026 e a base brasileira de participações na temporada complementam as listas históricas da Copa do Mundo e o recorte original da Premier League. Nenhuma dessas fontes garante vínculos atuais; IDs, atributos, valores e regras são tratados conforme a origem. Consulte DATA_SOURCES.md.
- Fontes: OpenFootball (dados de calendários de domínio público), CBF (listas factuais), [OpenFootball World Cup](https://github.com/openfootball/worldcup.json), [OpenFootballBase](https://florentfougeres.github.io/OpenFootballBase/) e FPL sob demanda. Argentina: [futbol-argentino-data](https://github.com/rhinoah/futbol-argentino-data) / Wikipedia em espanhol, CC BY-SA 4.0; veja [DATA_SOURCES.md](DATA_SOURCES.md).
- Importação local CSV/JSON, prévia, controle de identidade e cobertura. Base inicial e carreiras salvas ficam separadas. Os elencos e as regras oficiais ainda não estão completos; resultados, atributos, preços, salários e notícias são simulados.

## Sistemas

Carreira profissional com propostas de clubes menores; modo livre com escolha de clube e caixa; calendário, copas, acesso/rebaixamento simplificado, mercado, negociação, contratos, atletas livres, vestiário e valorização dinâmica, academias Sub-20 persistentes para todos os clubes, promoção e renovação de atletas artificiais, copas nacionais/continentais em paralelo, treino, scouting com missões e relatórios, tesouraria e projeções, carreira pessoal, estádio WebGL experimental com fallback 2D, cinco câmeras, replays, substituições, modo jogador/híbrido, oito slots de saves locais e biblioteca gráfica privada.

## Atualizações locais 2.1–2.2

O jogo inicia sem sincronizar FPL automaticamente. Atualize as fontes apenas pelos botões de importação. Mercado → Fim de contrato: planeje até 12 alvos por clube para a próxima temporada, com previsão de salário e custo inicial; só assina se o atleta ficar livre e as condições ainda forem válidas. Temporada → Dossiês de temporada: histórico do treinador, resultados, finanças, títulos e evolução dos atletas, com exportação JSON. Os registros começam após esta atualização.

## Testes

Node.js 18+ (somente para desenvolvimento):

```sh
node tests/worldtouch2.cjs
node tests/local-features.cjs
node tests/match-presentation.cjs
node tests/roster-import.cjs
node tests/extended-career.cjs
node tests/world-youth.cjs
node tests/dynamics-broadcast.cjs
node tests/free-agents.cjs
node tests/season-dossiers.cjs
node tests/catalog-expansion.cjs
```

Teste real de navegador opcional: `npm install --no-save playwright`, `npx playwright install chromium`, `node tests/browser-smoke.cjs`. O workflow da branch executa regressões sem publicar o jogo. Testes em JS/DOM simulado foram executados; a execução Chromium ainda precisa ser confirmada. Consulte [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) para resultados e pendências.

Ainda faltam cobertura mundial integral, mapeamento físico dos megapacks, validação em Windows/navegador, realismo de transmissão e regulamentos oficiais completos. Nenhum login, cloud ou multiplayer é necessário ou pretendido para esta edição pessoal.
