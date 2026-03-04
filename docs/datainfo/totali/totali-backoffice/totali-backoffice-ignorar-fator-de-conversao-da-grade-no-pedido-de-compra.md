---
title: Totali Backoffice – Ignorar Fator de Conversão da Grade no Pedido de
  Compra
date: '2023-01-02'
description: Totali Backoffice – Versão 6.1G  Possibilita ao usuário decidir
  se quer ou não usar o fator de conversão, quando o valor definido da grade for maior
  que “1” (um), nos registro de pedidos de compra. Na forma padrão do
  Totali Backoffice, o valor definido na grade, é considerado tanto no registro da
  compra quanto no … Ler mais
categories:
- Totali Backoffice
tags:
- Fator de Conversão
- Ignorar Fator de Conversão
slug: totali-backoffice-ignorar-fator-de-conversao-da-grade-no-pedido-de-compra
featured_image: ''
---

**Totali Backoffice – Versão 6.1G**

Possibilita ao usuário decidir se quer ou não usar o fator de conversão, quando o valor definido da grade for maior que “1” (um), nos registro de pedidos de compra. Na forma padrão do Totali Backoffice, o valor definido na grade, é considerado tanto no registro da compra quanto no registro do pedido de compras.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘IGNFATCONGRAPEDCOM‘, ‘Ignora fator de conversão da grade no pedido de compra?**] para que, ao iniciar um novo Pedido de Compras, o fator de conversão informado na grade do produto seja ignorado e seja adicionado o valor “1” (um) automaticamente, permitindo que o usuário informe um valor diferente, caso deseje.

![](/images/2023/01/Ignorar-Fator-de-Conversao-01.png)

# **Utilização**

Principal > Compras > Pedidos > Registro

Ao iniciar um novo Pedido de Compras e inserir um produto cujo valor de [Fator de Conversão] gravado na grade do produto seja maior que “1”, a [Quantidade Movimentada] será também “1”. Veja exemplo de um produto com [Fator de Conversão] igual a “6”.

![](/images/2023/01/Ignorar-Fator-de-Conversao-02.png)

Ao ser inserido no grid, o [Fator de Conversão] é ignorado e o campo fica definido com o valor “1” automaticamente, permitindo, porém, que o usuário informe um valor diferente, caso julgue necessário.

![](/images/2023/01/Ignorar-Fator-de-Conversao-03.png)

Com o parâmetro desativado, permanecerá o [Fator de Conversão] igual a “6” e será feita a multiplicação pela [Quantidade Pedida]

![](/images/2021/09/LogoGesti.png) [2022054569](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022054569)
