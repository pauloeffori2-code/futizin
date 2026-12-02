# WORLDTOUCH — modo pessoal local

1. Baixe a branch worldtouch-2-rebuild (Code → Download ZIP) e extraia.
2. No Windows, abra JOGAR_LOCAL.bat. O navegador abrirá http://127.0.0.1:8765/. Mantenha a janela do servidor aberta.
3. Para atualizar, exporte a carreira, substitua os arquivos do programa e use o mesmo endereço local. Não limpe os dados do site.

O servidor usa exclusivamente loopback IPv4, serve apenas index.html e não oferece upload, acesso a outros arquivos, conta ou compartilhamento público. Não precisa instalar Python, Node ou Ollama. O sincronizador de dados precisa de internet; a simulação usa a base local. O inicializador não foi executado em uma máquina Windows nesta sessão.

## Packs gráficos privados

No menu Universo → Packs gráficos (ou na configuração da carreira em Dados), escolha Escudos ou Rostos. Extraia o RAR antes de selecionar a pasta. As imagens são redimensionadas para até 384 px, convertidas e armazenadas separadamente em IndexedDB, com limite de 160 MB otimizado. Não são incluídas nos saves nem enviadas ao GitHub. Use somente imagens cujo uso pessoal seja permitido.

O importador aceita PNG, JPEG, WebP e GIF, reconhecendo nome exato e ID interno do WORLDTOUCH. Para packs com números de Football Manager, não existe correspondência automática segura sem uma tabela de equivalência. Exporte o catálogo de entidades na tela gráfica para montar worldtouch-map.json na pasta das imagens:

    {"club":{"12345.png":"ID_EXATO_DO_CLUBE"},"player":{"67890.png":"ID_EXATO_DO_ATLETA"}}

Os números são exemplos fictícios. Associações individuais também podem ser feitas no jogo. A biblioteca não contém o Megapack TCM27: o RAR de 3,89 GB não pôde ser extraído neste ambiente. A correspondência automática de IDs do Football Manager depende de uma fonte de mapeamento verificável.

### Alternativa para packs Football Manager

Coloque uma lista `fm-names.txt` com uma linha `ID - Nome` por entidade na pasta escolhida. Se houver `config.xml` do pack, o jogo lê as associações de arquivo para ID. Também reconhece arquivos numéricos e prefixos TCM com o mapa ID/nome. Só nomes únicos coincidentes são importados; conflitos e variantes ambíguas ficam sem associação. O site oficial TCM tem um Logo Checker; listas com nomes de clubes podem ajudar na correspondência. Não é necessário enviar o arquivo de imagens ao servidor.


## Importar elencos e novos sistemas

Na tela inicial, use Elencos reais e cobertura. Exporte os IDs dos clubes e o modelo CSV; informe identidade, posição, nascimento, fonte e data. QID e FM ID são opcionais. A prévia não altera a base; confirme para gravar. Os IDs FM explícitos também podem ligar os arquivos dos packs sem a lista fm-names.txt, desde que não haja conflito. Dados da carreira ativa não são substituídos.

Mercado → Planejamento: missões de scouting com duração e filtros, relatório e profundidade por posição. Escritório → Tesouraria: entradas e saídas por rodada, projeções, parcelas e metas consultivas. Central → Calendário: avanço de 1, 3, 5 ou 10 rodadas, com escalação automática, pausa por insuficiência de elenco e sem troca automática de temporada.

## Academias e calendário mundial

Elencos provisórios e atletas GER são simulados. A cada temporada há uma entrada limitada de jovens em todas as academias, com evolução por participação no Sub-20, promoção ao profissional e desligamento na idade-limite. Não se inventam atletas reais. A promoção manual preserva ao menos onze jovens e um goleiro; não há reposição infinita durante a mesma temporada.

Copas de países diferentes são simuladas simultaneamente, assim como copas continentais de regiões distintas. Novas carreiras e a próxima temporada dos saves existentes passam a usar o calendário compacto; fases em andamento não são reescritas. O motor não reproduz todas as datas e os regulamentos oficiais.

O jogo é somente para uso pessoal em localhost. O GitHub armazena o código de desenvolvimento, não os saves ou imagens; a visibilidade do repositório deve ser ajustada pelo proprietário se quiser restringir o código.

## Vestiário, atletas livres e apresentação das partidas

Elencos → Vestiário: papéis, satisfação, valorização e pedidos individuais por oportunidades. O treinador pode prometer minutos, recusar ou disponibilizar o atleta. Promessas têm prazo e efeito na moral. Mercado → Sem clube: atletas com contratos vencidos podem ser contratados sem taxa de transferência, mas com luvas, comissão e salário. As regras de prorrogação emergencial protegem o mínimo de 20 atletas e dois goleiros no encerramento da época; não são regras oficiais. O último clube de um atleta livre é mantido somente como vínculo histórico interno.

Elencos → Uniformes: cores principais e alternativas da transmissão 3D, independentes dos packs gráficos. Partidas → Estádio 3D: modelos low-poly e cinco câmeras. Cores, estádios e anatomia são estilizados; sem promessa de fidelidade física ou reprodução do uniforme real.

Na configuração inicial, o sincronizador OpenFootballBase e o novo importador de catálogo JSON apresentam prévia, preservam IDs de clubes e atletas reconhecidos, mantêm registros ausentes na fonte e evitam sobrescrever vínculos com data mais recente. A rede e o provedor podem impedir a sincronização; o jogo continua local. Nenhum save existente é atualizado automaticamente.


## Planejamento de contratos e memória da carreira

A inicialização não atualiza FPL automaticamente. Use os controles de sincronização somente quando desejar atualizar a base. Mercado → Fim de contrato permite reservar um plano de recrutamento (não um contrato garantido) para até 12 alvos; a assinatura só ocorre na virada se o jogador estiver livre e as condições forem aceitas. Temporada → Dossiês de temporada registra o elenco final, resultados, finanças e trajetória individual, com exportação JSON. Saves antigos passam a registrar somente as próximas temporadas concluídas.


## Catálogo offline 2.2

Uma nova carreira já inclui 1.203 clubes, 65 campeonatos e 21.838 registros importados sem usar API ou internet. Todos os clubes das Séries A–D brasileiras têm algum jogador real registrado. O catálogo não equivale a elencos contratuais atuais e ainda contém lacunas; GER completa o número de jogadores quando necessário. Carreiras existentes são preservadas, não substituídas pela base inicial nova.
