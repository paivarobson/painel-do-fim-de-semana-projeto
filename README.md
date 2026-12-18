# Painel do fim de semana

Painel com programas perto de Aquiraz e em Fortaleza para o fim de semana de sexta 18 a domingo 20 de dezembro de 2026.

## Versão oficial

A versão oficial é a publicada: https://paivarobson.github.io/painel-do-fim-de-semana-projeto/

Quem receber esse link abre a versão atual do painel, sem precisar de conta. Qualquer cópia de prévia ou rascunho em outra ferramenta é só apoio de edição, não é a versão para compartilhar.

## Como este painel é montado

- `index.html`: o painel completo em um único arquivo, com conteúdo, visual e comportamento. Pronto para abrir no navegador ou publicar em qualquer hospedagem estática.
- `analytics/`: medição anônima de visitas, seções vistas, cliques e feedback pelo Umami Cloud. Ver `analytics/README.md`.
- Formulário de sugestões e correções no fim da página, com envio principal pelo Web3Forms e contingência pelo FormSubmit.
- Rodapé assinado pelo autor, com fontes conferidas e aviso de contagem anônima.

Sem dados pessoais neste repositório. Chave pública do formulário e identificador público da medição ficam na página porque são feitos para isso, não são senhas. E-mail do autor não aparece na página nem aqui.

## Como replicar e publicar outro painel igual

1. Copie `index.html` e troque conteúdo, datas, programas, lugares e fontes. Mantenha cards enxutos com detalhes expansíveis, etiqueta de período, filtro por dia com o dia vigente marcado e feedback Amei, Útil e Não útil em cada card.
2. Crie um repositório público novo, só com a página e o mínimo necessário. Documentação de bastidor e anotações de trabalho ficam fora do repositório público, em repositório privado ou arquivo local.
3. Publique com GitHub Pages a partir da branch `main`, pasta raiz. No plano gratuito, Pages exige repositório público. Limites práticos: site até 1 GB e banda flexível de 100 GB por mês. Um site principal por conta e um site por repositório, sem limite de repositórios.
4. Ligue a medição anônima seguindo `analytics/README.md` e confira no painel do Umami com um clique de teste identificado.
5. Ligue o formulário de feedback:
   - Principal: conta gratuita no Web3Forms, criar formulário e usar a chave pública de acesso no campo `access_key`. Plano gratuito com histórico das mensagens por 30 dias e limite mensal de envios, conferir o limite vigente ao replicar.
   - Contingência: ativar o mesmo endereço no FormSubmit e usar o apelido aleatório no lugar do e-mail, para o endereço não aparecer na página. A contingência só entra se o envio principal falhar, com a mensagem marcada como contingência.
   - Campos: tipo, onde, card ou lugar opcional, descrição e e-mail opcional só para retorno. Deixar claro na tela o que é enviado.
   - Testar com mensagem identificada como teste e confirmar a chegada na caixa do autor antes de divulgar.
6. Confira a página publicada, não só o arquivo local: conteúdo novo no ar, formulário presente, rodapé assinado, nenhum e-mail pessoal e nenhum dado de quem visita sendo coletado além do que a tela avisa.
7. Divulgue só o link publicado. Atualização entra por novo envio à branch `main` e conferência no link depois da publicação.

## Privacidade e medição

- Contagem anônima de visitas, cliques e avaliações de cada card, sem cookie e sem identificar a pessoa.
- Conteúdo do formulário e e-mail de quem escreve não vão para a medição. A medição conta só que houve envio, por tipo, e se a contingência foi usada.
- Feedback por card é contado por título do card, sem identificar quem avaliou.

## Observações

- Programação conferida em 17/12/2026. Horários, ingressos e disponibilidade podem mudar, confira na fonte antes de sair.
- Ofertas de comida conferidas em 18/12/2026, com preço, validade e ressalvas nos cards. Nada é comprado ou reservado pelo painel.
