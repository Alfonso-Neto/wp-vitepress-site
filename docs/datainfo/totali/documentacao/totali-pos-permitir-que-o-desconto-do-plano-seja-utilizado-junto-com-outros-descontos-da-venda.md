---
title: Totali Pos – Permitir que o desconto do plano seja utilizado junto com
  outros descontos da venda
date: '2025-05-02'
description: 'Totali Commerce: A partir da versão 6.7r07 Essa parametrização visa
  possibilitar que o desconto configurado em um plano de pagamento, seja aplicado
  em uma operação de venda que já tenha desconto proveniente de alguma campanha configurada
  no Commerce Web.'
categories:
- Documentação
- Totali
tags: []
slug: totali-pos-permitir-que-o-desconto-do-plano-seja-utilizado-junto-com-outros-descontos-da-venda
featured_image: ''
---

**Totali Commerce: A partir da versão 6.7r07**

Essa parametrização visa possibilitar que o desconto configurado em um plano de pagamento, seja aplicado em uma operação de venda que já tenha desconto proveniente de alguma campanha configurada no Commerce Web.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **`['PERM_SOMA_DESC_PLANO' – Permitir que o desconto do plano seja utilizado junto com outros descontos da venda?]`**  para que , ao ser realizada uma operação de venda de uma campanha configura no Commerce Web e o plano de pagamento também tenha desconto, o desconto do plano seja somado ao desconto da campanha.

![](/images/2025/05/Parametro_Aplica_Desconto_do-Plano.png)

Configurações > Vendas > Campanhas de Promoção

A aplicação do parâmetro acima se dá ao criar uma campanha de venda onde o cliente compra um produto e ganha outro. Ao finalizar a operação de venda, se a loja ainda quiser conceder um desconto extra, por exemplo, ao receber à vista em dinheiro, o desconto poderá ser aplicado.

![](/images/2025/05/CW_Campanha.png)

# **Utilização**

## Totali Pos

No exemplo abaixo, na compra que qualquer item do departamento [Uso Doméstico], o cliente leva de brinde um rolo de papel toalha. Além disso, como o [plano de pagamento](/blog/totali/totali-backoffice/totali-commerce-backoffice-cadastro-planos-de-pagamento.md  "Configurar Planos de Pagamento") utilizado concede ainda um desconto de 5% para pagamento à vista.

![](/images/2025/05/Pos_Aplica_Desconto_Extra01.png)

![](/images/2025/05/Pos_Aplica_Desconto_Extra02-2.png)

![](/images/2025/05/Pos_Aplica_Desconto_Extra03-2.png)

![](/images/2025/05/Pos_Aplica_Desconto_Extra04-2.png)

![](/images/2025/05/Pos_Aplica_Desconto_Extra05-2.png)

![](/images/2021/09/LogoGesti.png) [2024103653](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2024103653)
