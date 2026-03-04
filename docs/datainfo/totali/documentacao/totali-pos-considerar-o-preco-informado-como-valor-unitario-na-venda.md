---
title: Totali PoS – Considerar o Preço Informado como Valor Unitário na Venda
date: '2022-09-07'
description: Quando o cliente quiser efetuar uma venda informando a quantidade e o
  valor unitário de cada item, o PoS irá fazer a multiplicação e mostrar o valor total
  da operação. Ex. Efetuar uma venda de 3 itens com valor unitário de R$ 20,00, totalizando
  R$ 60,00 na operação.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Preço Informado como Valor Unitário na Venda
slug: totali-pos-considerar-o-preco-informado-como-valor-unitario-na-venda
featured_image: ''
---

Quando o cliente quiser efetuar uma venda informando a quantidade e o valor unitário de cada item, o PoS irá fazer a multiplicação e mostrar o valor total da operação. Ex. Efetuar uma venda de 3 itens com valor unitário de R$ 20,00, totalizando R$ 60,00 na operação.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[‘PRECO_INF_UNITARIO‘ – Preço informado é unitário no Totali POS?**] para que seja feita a multiplicação da quantidade de itens pelo valor informado diretamente na tela inicial de operação de venda.

O parâmetro pode ser “Geral” (Aplicado para todas as filiais) ou “Por Filial” (Aplicado somente para uma filial específica).

![](/images/2022/09/Parametro-Preco-Unitario-01-1.png)

![](/images/2022/09/Parametro-Preco-Unitario-02-2.png)

# **Utilização**

## Totali PoS

Com o parâmetro ativo, haverá um mudança no comportamento padrão. Ao inserir o comando Quantidade x Valor + Referência do Produto, (3*20.00$7897752726042), será feita a multiplicação e exibido o valor total da operação de R$ 60,00.

Com o parâmetro DESATIVADO, o mesmo comando resultaria em uma operação de venda com 3 itens pelo valor total de R$ 20,00.

![](/images/2022/09/Operacao-01.png)

![](/images/2022/09/Operacao-02.png)

![](/images/2021/09/LogoGesti.png) [2022049665](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022049665)
