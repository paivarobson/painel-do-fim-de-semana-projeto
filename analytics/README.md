# Medição anônima de acessos e cliques

Preparado em 18/12/2026 para saber se o painel está sendo acessado e se está tendo valor, sem saber quem é a pessoa.

## Escolha

Umami Cloud, plano Hobby gratuito conferido em dezembro de 2026: 1 site, até 100 mil eventos por mês e 6 meses de histórico. A documentação do Umami diz que o código de medição não usa cookies e não coleta dado pessoal identificável.

Alternativas conferidas:

- GoatCounter: gratuito para uso razoável, sem cookies e com eventos de clique simples, mas sem propriedades de evento e com painel mais pobre para analisar valor.
- Cloudflare Web Analytics: gratuito e sem cookies, mas sem eventos personalizados, então não conta clique em oferta, filtro ou botão.

## O que mede

- Visitas e visualizações do painel, por dia e horário.
- Origem agregada, aparelho, navegador e país ou região quando o serviço disponibilizar.
- Seções vistas, por `data-analytics-section`.
- Cliques em botões e filtros, pelo texto curto do botão.
- Cliques em links externos, por domínio de destino e nome curto do item, sem enviar a URL completa.
- Feedback por card: `feedback-card-amei`, `feedback-card-util` e `feedback-card-nao-util`, por título do card, sem texto livre.
- Envio do formulário de sugestões: `feedback-form-enviado` por tipo, e `feedback-form-contingencia` quando o envio principal falha e a contingência é usada. Conteúdo e e-mail de quem escreve não são enviados à medição.

## O que não mede

- Nome, e-mail, telefone, CPF ou conta da pessoa.
- Cookie, localStorage ou identificador criado pelo nosso código.
- Texto digitado, busca digitada ou parâmetro da URL.
- Quem foi, se a mesma pessoa voltou em outro dia ou se ela realmente foi ao programa. Isso só aparece com link diferente por pessoa ou feedback dela.

## Privacidade

- `painel-analytics.js` respeita Do Not Track e Global Privacy Control.
- A configuração do Umami exclui busca e hash da URL.
- Rótulos são cortados e normalizados antes do envio.
- Medição desligada enquanto `websiteId` estiver vazio ou de exemplo. Sem conta criada, nada é enviado.

## Para ligar

1. Criar conta gratuita no Umami Cloud, com o e-mail escolhido pelo dono do painel. Criar conta em serviço externo só com autorização dele.
2. Criar o site do painel e copiar o `websiteId`.
3. Publicar `config.js` a partir de `config.example.js`, com o `websiteId` preenchido. Esse identificador é público, não é senha.
4. Incluir no fim da página publicada, nesta ordem: `analytics/config.js` e `analytics/painel-analytics.js`.
5. Marcar as seções principais com `data-analytics-section`, por exemplo `programas`, `onde-comer-com-desconto` e `roteiros`.
6. Marcar ações importantes com `data-analytics-event` e `data-analytics-label`, por exemplo oferta, filtro, compartilhar e feedback.
7. Abrir o painel publicado uma vez, clicar em um filtro e em um link externo, e conferir no Umami se visita e eventos apareceram.
8. Avisar no rodapé do painel, em uma linha: contagem anônima de visitas e cliques, sem cookie e sem identificar você.

## Leitura de valor

Não olhar só visita. A leitura útil é:

- Quantas visitas viraram clique em programa, oferta ou link externo.
- Quais seções foram vistas e quais ninguém abriu.
- Quais ofertas receberam clique e quais só ocuparam espaço.
- Feedback útil contra não útil.
- Retorno em outro fim de semana, de forma agregada.

Clique alto com feedback baixo indica curiosidade sem valor. Visita baixa com clique e feedback altos indica painel útil para pouca gente, problema de distribuição, não de conteúdo.
