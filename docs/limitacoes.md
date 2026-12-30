# Limites e viabilidade (conferido em 29/12/2026)
- **Supabase Free:** 500 MB de banco, 5 GB de tráfego, 2 projetos ativos; pausa após 1 semana sem atividade (reativar no painel). Sem backup automático.
- **Resend Free:** 3.000 e-mails/mês, 100/dia (fontes de terceiros). Exige domínio verificado.
- **Cloudflare Workers Free:** 100 mil requisições/dia e 10 ms de CPU por requisição (fonte de terceiros). Medir a CPU após o deploy.
- **Shopee:** há API GraphQL oficial com AppID e segredo, sem cookie (`productOfferV2`). Viável; não testada com a conta.
- **Mercado Livre:** relatos de terceiros indicam 403 na busca `sites/MLB/search`; sem confirmação oficial nem teste com a conta.
  **Alternativa adotada:** só catálogo próprio, com link de afiliado manual. Sem scraping e sem cookie.
