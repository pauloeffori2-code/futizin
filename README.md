# WORLDTOUCH — edição offline

Abra [index.html](./index.html) baixado do repositório em Chrome/Edge. A base é incorporada ao arquivo, sem servidor ou API obrigatória. Para obter o arquivo, use o botão Download raw file no GitHub ou baixe o ZIP do repositório.

**Base de 07/12/2026:** 18 ligas, 368 clubes e 10.515 atletas de clubes; 48 listas nacionais separadas. Dados de elencos: [OpenFootballBase-Data data-1.38.2](https://github.com/florentfougeres/OpenFootballBase-Data/releases/tag/data-1.38.2), Wikipedia CC BY-SA 4.0 e Wikidata CC0. O arquivo [data/coverage.json](data/coverage.json) contém os números verificados. Atributos, finanças e resultados são simulados. Não é uma cobertura mundial completa; divisões e clubes fora desse recorte ainda faltam.

## Desenvolvimento

Edite `src/worldtouch.html`, não o HTML gerado. O workflow `offline-world.yml` verifica hashes, normaliza a distribuição, testa e gera `index.html` e JSON importável. Para reproduzir localmente com Python 3.12 e Node 22: `pip install pyarrow==19.0.1`, `python tools/build-world.py`, `node tools/embed-world.cjs`. A geração requer internet uma vez; o jogo não. Saves antigos não são substituídos pela base nova.

## Histórico da versão 0.8

# WORLDTOUCH — versão web 0.8

[Versão online de testes](https://worldtouch.vercel.app/). Este repositório contém inicialmente o jogo standalone em `index.html`; a distribuição modular, servidor local e testes citados abaixo pertencem ao pacote de desenvolvimento 0.8 e ainda não foram migrados para este repositório.

# WORLDTOUCH 0.8 — Football Universe

## Abrir o jogo

- Opção simples: abra `worldtouch_v08.html` no Chrome/Edge. Não exige instalação. O servidor local não funciona nessa opção; o salvamento normal no navegador continua disponível.
- Opção modular: extraia todo o ZIP e execute `INICIAR_WINDOWS.bat` (Python 3.10+ instalado) ou `python iniciar.py` no terminal. Acesse http://127.0.0.1:8765/. O servidor é apenas local, não deve ser publicado na internet.
- Exporte os saves da versão anterior antes de migrar, e restaure pelo menu Dados e carreira. Não sobrescreva arquivos antigos. Os slots do servidor são independentes do salvamento do navegador.

## Novidades

* Interface escura refinada, navegação móvel horizontal, tabelas e componentes responsivos.
* Explorar: busca de clubes, atletas e seleções da base disponível; perfis de clubes, lista de observação com até 100 jogadores.
* Carreira jogador: seis árvores de especializações com cinco níveis, custo em XP e melhoria de atributos. Os quatro modos da versão anterior continuam disponíveis.
* Central de papéis e desafios: observador, presidente e olheiro com atalhos e avanço automático. São papéis auxiliares do mesmo universo, não modos completamente independentes. Desafios de título, G4, caixa e utilização de jovens avaliados ao fim da temporada.
* Museu: artilheiros históricos e arquivo anual de premiações.
* Auditoria: validação de IDs, clubes, origem, pontos, calendário, escalação, atributos; avisos sobre elencos incompletos e possíveis duplicidades. Editor de OVR/POT simulado com registro de alteração.
* Servidor local SQLite: slots, últimas dez revisões por slot, checksum SHA-256, verificação de conteúdo e recuperação por número de revisão. Na aba Integridade, informe o slot; deixe a revisão vazia para recuperar a mais recente. O banco fica em storage/careers.sqlite3. Backups externos são recomendados.
* Preserva o motor espacial discreto, as 48 seleções, as quatro carreiras, o mercado, as copas, os importadores e os três projetos de desenvolvimento da versão anterior.

## Dados e cobertura — limite crítico

380 registros de atletas de 20 clubes da Premier League, 1.248 registros de listas nacionais (48 seleções), 143 vinculados aos clubes carregados. Identidades consultadas em fontes comunitárias, não uma API oficial universal. Não há novos atletas fictícios. Os resultados, atributos, valores, contratos e notícias do jogo são simulados. As demais ligas e as divisões brasileiras dependem dos importadores da pasta `tools` e de disponibilidade/licenciamento do fornecedor. Sem chave, rede e fonte confiável não há integração validada nem cobertura completa. Consulte os documentos da pasta tools. Aposentadorias fazem o universo envelhecer; não há renovação geracional artificial. Não se trata de uma versão final.

## Testes reproduzíveis

Com Node.js 18+:
- `node tests/regression.cjs`: regressão de duas temporadas, Copa 48/104, finanças e mercado.
- `node tests/platform.cjs`: dez temporadas (474 compromissos no cenário determinístico), busca, lista de observação, habilidades, editor, integridade.
- `node tests/endurance.cjs`: tentativa de 30 temporadas (pode demorar; teste anterior interrompido por limite de execução depois de 13 temporadas). Não confirma jogabilidade esportiva realista por décadas.
- `python tests/storage.py`: handlers de API e banco temporário; revisões, leitura, bloqueio de origem, rejeição de corrupção e recuperação de revisão anterior. Não inicia servidor HTTP real.

Logs incluídos. DOM simulado; não houve validação visual completa em navegador, teste ponta a ponta de conexão externa ou multiplayer. A nova distribuição separa CSS, motor herdado, módulos de interface e servidor, mas não é uma migração completa para React/TypeScript/PostgreSQL/Supabase. Não há contas, sincronização cloud, modo seleção controlado pelo usuário, carreira empresarial independente, física contínua, regulamentos completos ou multiplayer. Ainda há necessidade de cobertura mundial autorizada e testes de navegador e produção.