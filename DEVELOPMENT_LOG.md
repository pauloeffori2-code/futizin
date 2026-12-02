# WORLDTOUCH 2.0 — registro de desenvolvimento

## Ciclo de 02/12/2026

- Laboratório tático com arrastar/soltar, esquemas, desfazer, compatibilidade, comparação; campeonato Sub-20 integrado.
- Navegação em sete departamentos, planejamento de treino de quatro rodadas, câmera 2.5D em três ângulos, galeria de troféus estilizados.
- Importador expandido OpenFootballBase, validação de cobertura, suporte a escudos com licença apropriada, elenco incompleto separado de atletas gerados.
- Índices de clubes/jogadores/elencos e reposição em lote.
- Catálogo inicial: 312 clubes em 12 ligas, 380 registros de atletas importados preservados; 6.484 jogadores provisórios/gerados em uma nova carreira, devidamente identificados. Listas de clubes adicionais provenientes dos calendários OpenFootball (domínio público) e da CBF. Regulamentos, atributos, resultados, transferências e economia são simulações. As Séries A–D existem; Série D com 16 grupos e fase final em jogos únicos e seis acessos simplificados. Não confundir com o regulamento oficial completo.
- Testes do motor executados com DOM simulado. Teste determinístico: 115 avanços, temporada 2027, 312 clubes, seis acessos da Série D, 16 grupos, 0 erros de integridade; serialização/restauração validada. Reproduzir: node tests/worldtouch2.cjs (Node 18+).

## Limitações e pendências

A base de atletas reais não é completa, e a sincronização externa não foi validada ao vivo. A maioria dos clubes novos usa atletas artificiais provisórios. Escudos, fotos e modelos 3D oficiais precisam de fontes autorizadas. A transmissão em perspectiva 2.5D não é um motor 3D completo. Navegação, arrastar/soltar, animações e renderização precisam de validação de navegador. Ainda faltam cenas, áudio, maior profundidade de mecânicas e regulamentação, robustez do mercado, contas/nuvem e cobertura mundial integral. Preservar branch main e não anunciar a prévia como produto final. Não incluir credenciais.

## Próximo trabalho

Priorizar testes ponta a ponta em navegador, dados reais e atualizações autorizadas, economia/mercado/contratos, carreira com objetivos e consequências, animações e ambientes, calendário e regulamentos específicos, qualidade de arte e validação de saves de longo prazo. Trabalhar na branch worldtouch-2-rebuild.

## Ciclo seguinte — gráficos pessoais, negociações e execução local

- Biblioteca gráfica privada: importação de pastas PNG/JPG/WebP/GIF, associações manuais e por nomes únicos, IDs internos e mapa JSON; armazenamento IndexedDB independente do save, limite de 160 MB otimizado, sem upload.
- Suporte a config.xml de Football Manager e fm-names.txt (ID - Nome), com preferência para variantes normais e bloqueio de ambiguidades. TCM27 de 3,89 GB não foi extraído nem distribuído. As imagens ainda não estão associadas; o mapa de nomes/IDs depende de dados verificáveis. Rostos exigem pack separado quando não incluídos.
- Central de negociações com contrapropostas, bloqueio de proposta muito baixa, aceite separado da assinatura, taxa, salário, luvas, comissão, parcelas, revenda, empréstimos, renovações, lista de vendas e contrapropostas de compradores. Painel de caixa, dívida, recebíveis e obrigações.
- Importação de elencos por temporada efetivamente disponível (calendário anual ou europeu), QID, idade calculada e preservação de ligas anteriores; fonte externa não foi validada ao vivo. A base inicial continua com 312 clubes, 12 ligas e 380 registros importados.
- Inicializador JOGAR_LOCAL.bat e servidor PowerShell restrito a loopback 127.0.0.1:8765, sem dependências externas instaláveis. O modo local foi escolhido por solicitação do usuário, sem nova publicação Vercel. O inicializador e a importação real de imagens ainda exigem teste no Windows/navegador.
- Testes de associação, XML, contraoferta, assinatura única, parcelas, empréstimo, renovação e seleção de temporada aprovados no motor JS; regressão determinística de temporada: 115 avanços, 312 clubes, 6918 jogadores ao final, 6 acessos e 0 erros de integridade. Não é validação ponta a ponta de navegador.


## Ciclo de continuidade — objetivos, saves e dados FPL

- Metas da diretoria (posição, reserva financeira, minutos sub-21), revisão a cada quatro compromissos, bônus anual idempotente, ofertas de reconstrução em clubes menores quando confiança baixa; sem demissão forçada.
- Biblioteca de até oito saves independentes, exportação/importação, atualização e exclusão confirmadas, armazenamento local separado das imagens.
- Backup gráfico binário WTG, validação de cabeçalho e tamanho, reconciliação conservadora por ID, QID ou nome exato + país/data de nascimento; conflitos preservados.
- Alternativa gratuita para FPL: fonte direta e fallback CSV 2026/27 do repositório de Vaastav Anand, com crédito, sem redistribuir os CSVs. Teste com arquivo efetivamente obtido: 672 registros, 20 clubes, 25–43 atletas por clube; 312 clubes preservados no universo. O jogo tenta atualizar no primeiro acesso local sem carreira ativa e sem FPL, sujeito a internet, CORS e armazenamento. Não é feed ao vivo garantido. Os valores/OVR são estimados. Os arquivos de dados não foram incorporados à base offline inicial.
- Teste de 32 telas com DOM simulado, uma partida com elenco FPL importado, regressão de 115 avanços e 0 erros de integridade. Testes locais: node tests/worldtouch2.cjs e node tests/local-features.cjs. Ainda não se trata de teste visual em navegador ou execução Windows real.
- Pendências: cruzamento integral FM IDs, imagens físicas TCM/DF11, fonte mundial de elencos, realismo visual e 3D, testes de navegador. Sem nova publicação Vercel; preservar modo pessoal/local e main.


## Ciclo — transmissão 3D, replays e decisões em campo

- Estádio 3D nativo WebGL (geometria procedural, 24.408 vértices no cenário de teste), quatro câmeras (lateral, diagonal, atrás do gol, aérea), fallback 2D. Não depende de biblioteca externa; sem modelos oficiais, animação esquelética ou física 3D real. Motor probabilístico existente permanece responsável por resultados.
- Replays das seis partidas mais recentes: 46 quadros (0–90 min, a cada dois minutos), navegação por quadro, câmera selecionável, eventos e posse por ações. Correção da posse: percentual de ações dos dois lados, não divisão por minutos.
- IA adversária adaptativa, pressão ou proteção da vantagem conforme placar, substituições por fadiga/compatibilidade, instruções ao vivo e conversa de intervalo. Pausa automática na transmissão ao vivo; simulação rápida não é interrompida.
- Central pré-jogo e pós-jogo, forma recente, força Elo relativa, desfalques, capacidade, comparativos e destaque estatístico, com replay e análise.
- Teste do motor por três temporadas: 329 avanços, 2029, 312 clubes, 6923 jogadores, seis replays retidos, save serializado ~11,7 MB, zero erros de integridade. Smoke test de 33 telas, quatro modos de transmissão, replay completo; node tests/match-presentation.cjs. Testes com DOM simulado; WebGL real e Windows ainda não validados. Tentativa de acessar ambiente de navegador/container indisponível. Não houve publicação Vercel, nem expansão efetiva de elencos ou importação dos packs neste ciclo.


## Ciclo — identidades reais e cobertura local

- Importador CSV local com prévia, validação integral, origem/data, nascimento, IDs de clube e atleta, QID e FM ID opcionais, confirmação antes de persistir, preservação dos saves. Rejeita conflitos e homônimos ambíguos; não elimina atletas por nome isolado na sincronização entre ligas.
- Dashboard de lacunas (menos de 16 atletas ou sem goleiro), exportação de IDs de clubes e modelo CSV. Associação dos packs por FM ID explícito, sem inferir IDs; conflitos ignorados.
- Fonte OpenFootball worldcup.json, 48 seleções / 1.248 registros de 2026; acrescentados 397 jogadores com vínculo de clube na lista da Copa, 97 clubes de oito ligas. Catálogo offline: 777 identidades importadas, 312 clubes / 12 ligas. Fonte histórica, não elenco atual confirmado; posições amplas e atributos simulados. Não sobrescreve clubes que já tenham atletas importados. FPL continua atualização opcional, sem garantia de rede. Nenhuma imagem física importada.
- Regressões em JS/DOM simulado: {"tests/worldtouch2.cjs":{"ok":true,"clubs":312,"players":6918,"season":2027,"advances":115,"promotions":6,"groups":16,"integrity":[]},"tests/local-features.cjs":{"screens":33,"slots":2,"board":3,"graphics":true,"integrity":[]},"tests/match-presentation.cjs":{"screens":33,"modes":4,"replayFrames":46,"integrity":[]}}. Testes do CSV e FM ID com registros de fixture em memória; não são atletas reais adicionais. Reproduzir: node tests/roster-import.cjs. Sem teste de navegador ou Windows real. As divisões adicionais consultadas no OpenFootball 2026/27 não estavam disponíveis; não foram inventadas. Main e Vercel preservadas.


## Ciclo — expansão de ligas e gestão avançada

- Cinco ligas europeias de 2026/27 (+72 clubes) e duas divisões argentinas de 2026 (+66 clubes), fontes verificadas e atribuição em DATA_SOURCES.md. Base offline: 450 clubes, 19 campeonatos, 876 identidades, incluindo 496 vínculos históricos de atletas das listas da Copa. +99 atletas nesta etapa. Sem atualização ao vivo confirmada ou elencos completos. Argentina: duas zonas por divisão, 15+15 e 18+18, turno/returno intrazona e dois acessos/rebaixamentos simplificados, sem mata-mata e interzonais oficiais.
- Planejamento de elenco: missões de scouting pagas de 2/4/6 rodadas, capacidade vinculada ao departamento, filtros de idade, origem, posição, valor e país do clube, relatórios em intervalos estimados persistentes por clube, lista de contratos próximos do vencimento, profundidade por posição e cancelamento sem reembolso. Não é observação de estatísticas reais.
- Tesouraria: categorias de caixa persistentes por clube/rodada, reconciliação de prêmios diretos, histórico de até 400 rodadas, projeção estática de receitas/despesas, impacto de contratação, compromissos futuros, metas consultivas de reserva/folha. Histórico anterior não inventado; metas não bloqueiam negócios.
- Avanço rápido explícito de 1/3/5/10 rodadas, pausa ao sair do calendário, insuficiência de elenco ou janela internacional; copas opcionais, sem W.O. ou mudança de temporada automáticos. Simulação normal, salvamento por avanço.
- Regressões executadas com JS e DOM simulado: temporada Série D, 144 avanços, 450 clubes, 9951 atletas no save, 6 acessos, 16 grupos, zero erros. Carreira argentina, 145 avanços, dois acessos e dois rebaixamentos, zonas 15/15 e 18/18 preservadas, 7 relatórios de scouting, conciliação financeira zero, zero erros. 35 telas, 4 modos de apresentação, replay de 46 quadros, saves e importadores aprovados. Teste em Chromium preparado, workflow da branch configurado sem implantação; execução real ainda não confirmada. Main e publicação online anteriores preservadas. Megapacks de escudos e rostos ainda não importados.


## Ciclo — expansão intercontinental, academias e calendário compacto

- Diretriz confirmada pelo usuário: jogo exclusivamente pessoal/local, sem versão online. Nenhuma implantação realizada. Verificação da API GitHub: repositório de código público, sem GitHub Pages; visibilidade não alterada. README corrigido para não afirmar hospedagem existente.
- 17 novos campeonatos: divisões adicionais da Inglaterra, Alemanha, Espanha e França, MLS, Liga MX, J1 League, Saudi Pro League, África do Sul, Egito, Marrocos, Coreia do Sul, A-League, Colômbia e Chile. +324 clubes, total 774 clubes/36 ligas/25 associações nacionais. 221 novas identidades reais históricas (+1097 total, 717 da Copa 2026); elencos incompletos, vínculos atuais não confirmados. Proveniência em DATA_SOURCES.md e registros internos. Nenhum resultado externo ou odds importado.
- Formação mundial: academias persistentes e competições Sub-20 em todas as ligas. Teste inicial com 11.558 jovens artificiais, 774 academias e 36 competições. Nomes por país, nacionalidade esportiva simulada (incluindo clubes canadenses/neozelandeses/galeses em ligas estrangeiras), evolução por jogos, promoção manual, graduação seletiva da IA, desligamento dos demais por idade. Jogadores provisórios não são convocáveis por nacionalidade artificial. Entrada única por temporada e mínimo de onze atletas/um goleiro antes de promover. Saves antigos são migrados sem apagar a academia ativa.
- Calendário: compactação de 156 para 23 compromissos de copas no cenário 2026, 32 competições com campeões. Copas nacionais e continentais são paralelizadas por tipo, mantendo a fase final da Série D antes das copas e o mundial depois. Saves antigos preservam o calendário em andamento até próxima temporada. Reservas alemães/espanhóis não sobem na regra simplificada.
- Testes executados: Série D 89 avanços, 774 clubes, 17.090 atletas profissionais no save (majoritariamente artificiais), 6 acessos, 16 grupos; Argentina 90 avanços, 4 movimentos de divisão, zonas preservadas, conciliação financeira 0; 35 telas DOM simulado, 4 modos de apresentação, 46 quadros de replay; importador CSV e FM ID aprovados; world-youth.cjs aprovado. Zero erros de integridade nas regressões. Chromium disponível no ambiente, mas sem resolução DNS para baixar o código pelo GitHub; execução real não confirmada e workflow ainda sem runs retornados. Teste de navegador atualizado; não afirmar validação visual real.


## Ciclo — evolução de jogadores, mercado livre, transmissão e atualização de dados

- Vestiário: papel de elenco, moral em função de minutagem e desempenho, evolução por experiência, valor de mercado dinâmico (idade, OVR, POT, contrato, moral e reputação), pedidos de minutos, promessas com prazo, recusa e listagem, histórico persistente. IA busca por necessidade e faixa de força, com candidatos indexados por função. Valores são simulados, não preços reais.
- Contratos: atletas livres mantêm identidade e último clube no histórico, sem integrar elenco/folha/escalação. Contratação sem taxa, com salário, luvas e comissão. IA pode contratar. Vencimento libera atletas elegíveis, proteção mínima e prorrogação emergencial; aposentadoria seletiva sem clube. Seleções excluem atletas aposentados. Teste japonês: 90 avanços, 1.175 livres após virada, 20 atletas no clube, zero erros. Não simula toda a legislação FIFA ou trabalhista.
- Consolidação de dados: prévia do sincronizador OpenFootballBase e importação JSON local, IDs de clubes e jogadores preservados quando reconhecidos por correspondências inequívocas, preservação de dados ausentes, alertas e proteção de vínculos datados. Base offline continua 774 clubes / 36 ligas / 1.097 identidades (717 históricas da Copa); sem nova importação real nesta etapa. Conexão externa indisponível no ambiente. Não inventar atletas reais; arquivos de fonte incompletos não são elencos oficiais.
- Transmissão: modelos low-poly arredondados com membros articulados geometricamente, cabelos, bola esférica, refletores e bancos, paleta configurável por clube e quinta câmera de acompanhamento. Validação de 60.102 vértices finitos em cinco ângulos; DOM simulado, sem confirmação gráfica em Chromium real. Geometria estilizada, sem motion capture, física contínua ou uniformes oficiais.
- Regressões: Série D 89 avanços, 774 clubes, 17.334 atletas no save, 6 acessos, 16 grupos; Argentina 90 avanços, 4 movimentos, conciliação zero; Japão 90 avanços e mercado livre; total 269 avanços, zero erros nas três carreiras. 37 telas DOM simulado, 4 modos, 46 frames de replay. Importadores e oito scripts de regressão aprovados em JS equivalente. GitHub Actions e Windows/navegador não confirmados; execução pessoal/local, sem hospedagem. Packs reais ainda não importados.


## Ciclo — recrutamento futuro e arquivo longitudinal

- Inicialização sem sincronização automática de FPL; importações manuais continuam disponíveis. Imagens remotas autorizadas, quando configuradas, ainda podem requerer internet; jogo e base inicial continuam locais.
- Mercado → Fim de contrato: até 12 alvos por clube, filtros, custo e salário previstos, cancelamento, contratação condicional na virada de temporada, histórico e prevenção de cobrança duplicada. Não é pré-contrato jurídico garantido. Sem débito antes da assinatura.
- Temporada → Dossiês: até 60 registros por carreira com tabela, saldo, dívida, Elo, títulos, movimento de divisão, elenco final e trajetória por atleta. Estatísticas do atleta incluem toda a temporada; não são atribuídas retroativamente ao clube. Exportação JSON. Sem inventar histórico de saves anteriores.
- Regressões executadas no motor JS com DOM simulado: Brasil 89 avanços / 6 acessos, Argentina 90 / 4 movimentos, Japão 90 / 1.175 livres, zero erros; teste novo de planejamento, cancelamento, assinatura única, temporada, dossiê e serialização: 90 avanços, 23 atletas no dossiê, zero erros. Reproduzir node tests/season-dossiers.cjs. Browser/Windows e packs físicos continuam pendentes. Base 774 clubes / 36 ligas / 1.097 identidades permanece parcial. Nenhuma implantação online.


## Ciclo 2.2 — catálogo ampliado e Brasil A–D

- 1.203 clubes (+429), 65 campeonatos (+29), 50 associações (+25), 21.838 registros de atletas importados (+20.741 em relação à base 2.1). Não são elencos completos ou atualizados em tempo real. 842 clubes com registros; 789 com pelo menos 16 registros e goleiro. 361 ainda não têm registros e 53 têm cobertura inferior ao critério indicado.
- Catálogo de setembro de 2026: 17.825 dos 17.849 registros masculinos do arquivo puderam ser associados a um clube da base; 16.859 novos, 940 reconciliados, 26 conflitos excluídos. 24 registros do Hyderabad FC não foram vinculados por incompatibilidade de participação na liga. Atributos e preços simulados, sem importar ratings proprietários.
- Base brasileira: 4.610 linhas 2026, 4.442 IDs; 168 IDs com múltiplos clubes não foram vinculados automaticamente. Das 4.274 identidades com clube único, 3.882 novas, 70 reconciliadas, 322 conflitos excluídos. 3.960 registros brasileiros ao todo (626 A, 609 B, 586 C, 2.139 D). Todos os 156 clubes têm algum registro; 131 têm pelo menos 16 atletas e goleiro. Dados de participação, não lista contratual atual. Saves existentes não são reescritos.
- Regressores JS/DOM simulado aprovados: Brasil 90 avanços, seis acessos da Série D, 16 grupos, 30.738 atletas incluindo artificiais em 2027; Argentina 91 avanços, quatro movimentações, reconciliação financeira zero; Japão 91 avanços no teste de atletas livres (2.229 livres); dossiês 91 avanços; base Sub-20 1.203 academias, 18.081 jovens; transmissão cinco câmeras, 60.102 vértices e 70 transferências no cenário determinístico. Zero erros de integridade nesses testes. Browser-smoke atualizado, ainda não executado em Chromium/Windows nesta sessão.
