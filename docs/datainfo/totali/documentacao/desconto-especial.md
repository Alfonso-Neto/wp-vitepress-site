---
title: Totali PoS – Plano de Pagamento com Desconto Especial
date: '2020-02-17'
description: Totali PoS – Versão 15.C |  Plano de pagamento com possibilidade
  de utilizar desconto especial.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Descontos
slug: desconto-especial
featured_image: ''
---

**Totali PoS – Versão 15.C**|  Plano de pagamento com possibilidade de utilizar **desconto especial**.

| Totali Commerce – Versão **5.7E**(ou superior)

| Totali PoS – Versão  **15.C** (ou superior)

# **Configuração**

## **Planos de Pagamento**

Principal > Tabelas > Planos de Pagamento

O percentual do desconto especial é definido no cadastro de planos de pagamento em [ ***Condições*** ].

#

O valor do desconto especial deve ser informado sempre com o sinal de negativo antes do numeral, como por exemplo: -10,0000 que significa 10% de desconto especial.

Caso o valor seja informado sem o sinal de negativo, o campo será zerado automaticamente.

# **Utilização**

Para utilizar o percentual de desconto especial, é necessário realizar uma venda, seja **NFe ** ou** CFe**, utilizando o plano de pagamento que recebeu a configuração do desconto especial. No exemplo abaixo foi utilizado o plano de pagamento à vista:

![](/images/2020/02/desconto_especialPos-1024x517.png)

O Desconto Especial destacado, foi definido nesta operação, como 10%. O valor foi aceito pelo POS, pois não ultrapassa o máximo definido no cadastro do plano, mas se o valor for maior que o definido, será marcado em cor vermelha:

![](/images/2020/02/desconto_especial.gif)

Ao definir 15% de desconto especial o sistema marcou o valor na cor vermelha, indicando que não será aceito. Caso seja necessário passar esse valor acima do máximo definido no cadastro do plano, será necessária uma autorização do supervisor do caixa para finalização da venda.

# **Visualização**

Principal > Vendas\Títulos > Manutenção

Para conferência do valor de “desconto especial” aplicado na venda deve-se ir até a tela de manutenção de notas no Totali Backoffice e verificar o campo “**Desconto Especial **” adicionado na guia** Dados da Nota**.

![](/images/2020/02/nota_commerce_desconto.png)
