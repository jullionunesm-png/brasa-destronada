/* Coroa Partida: endereço do banco de dados (Supabase) usado pelas contas e pelo jogo em grupo.
   Copie os dois valores do painel do Supabase, em Project Settings > API Keys (o passo a passo está em banco/PASSO-A-PASSO.md).
   Use só a chave pública (começa com sb_publishable_). Ela pode aparecer no jogo: quem protege os dados são as regras do banco.
   NUNCA coloque aqui a chave secreta (sb_secret_ ou service_role).
   Com os dois vazios, o jogo funciona normalmente, só sem conta e sem grupo. */
const SERVIDOR={url:'https://dbbptvzpsncwtolgmdix.supabase.co',chave:'sb_publishable_PfZwsWzu3HmSYYr0UsgkvQ_pszZnZWh'};
