# Estado em 01/12/2026
- Versão 0.8 publicada e preservada na Vercel; aplicação local com motor, 48 seleções e base parcial de clubes.
- GitHub alvo público, acessível somente para leitura; Supabase alvo rejeitou acesso. Nenhuma mutação remota efetuada nesta etapa.
- Preparada migração SQL de saves individuais com RLS, dez slots e revisão incremental. Ainda não aplicada nem testada em PostgreSQL.
- Preparado cliente REST modular, testado com HTTP simulado. Ainda não ligado à interface, não contém login nem sincronização automática.
- Próxima etapa: confirmar acesso, revisar e aplicar migração em projeto dedicado, testar com duas contas diferentes, integrar autenticação e interface, validar em navegador e publicar preview. Depois, expansão de dados reais e motor.

- GitHub: autorização de escrita confirmada em 01/12/2026. Código standalone 0.8 registrado no commit 2c8432bfb83e7db5e2a991a606045e5645ff6ea7. Supabase ainda sem acesso. Vercel permanece na publicação anterior.

## 07/12/2026 — base mundial offline
- Jogo pessoal, sem backend obrigatório. O gerador usa a release fixa data-1.38.2 de OpenFootballBase-Data, verifica SHA-256 e incorpora o JSON diretamente no HTML.
- A geração rejeita clubes sem XI válido e não inventa jogadores; plantéis com menos de 16 são sinalizados. Clubes de ligas não liberadas ficam no catálogo de cobertura.
- O workflow deve gerar o HTML, JSON importável e relatório com os totais reais. Não declarar cobertura mundial concluída antes da execução bem-sucedida e de testes no navegador.
- Saves existentes preservados; não alterar uma carreira com a base nova.

- Execução 47892976844 concluída: 18 ligas, 368 clubes e 10.515 atletas reais na distribuição HTML. Relatório em data/coverage.json. O teste estrutural passou; validação Chromium offline adicionada em seguida.
- Fonte de desenvolvimento separada em src/worldtouch.html; index.html é o produto gerado. Não editar o produto gerado manualmente.
