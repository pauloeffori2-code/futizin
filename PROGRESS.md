# Estado em 01/12/2026
- Versão 0.8 publicada e preservada na Vercel; aplicação local com motor, 48 seleções e base parcial de clubes.
- GitHub alvo público, acessível somente para leitura; Supabase alvo rejeitou acesso. Nenhuma mutação remota efetuada nesta etapa.
- Preparada migração SQL de saves individuais com RLS, dez slots e revisão incremental. Ainda não aplicada nem testada em PostgreSQL.
- Preparado cliente REST modular, testado com HTTP simulado. Ainda não ligado à interface, não contém login nem sincronização automática.
- Próxima etapa: confirmar acesso, revisar e aplicar migração em projeto dedicado, testar com duas contas diferentes, integrar autenticação e interface, validar em navegador e publicar preview. Depois, expansão de dados reais e motor.

- GitHub: autorização de escrita confirmada em 01/12/2026. Código standalone 0.8 registrado no commit 2c8432bfb83e7db5e2a991a606045e5645ff6ea7. Supabase ainda sem acesso. Vercel permanece na publicação anterior.
