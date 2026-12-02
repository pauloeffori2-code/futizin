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