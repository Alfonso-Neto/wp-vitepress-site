---
title: Totali Checkout NF – Devoluções de Compras Sem Destaque de IPI (CFOP
  5949 – Outras Saídas)
date: '2020-04-08'
description: Totall Checkout – Versão  5.8 | Configuração para que devoluções
  de compras sejam emitidas sem destaque do imposto IPI para CFOP 5949 – Outras
  Saídas.
categories:
- Totali Checkout NF
tags:
- CFOPs
- DevoluçõesCompras
- Impostos
slug: totali-checkout-nf-devolucoes-de-compras-sem-destaque-de-ipi-cfop-5949-outras-saidas
featured_image: ''
---

**Totall Checkout – Versão  5.8 |**Configuração para que** devoluções de compras sejam emitidas sem destaque do imposto IPI** para CFOP 5949 – Outras Saídas.

| Totali Commerce – Versão 5.7 (ou superior)

# **Configuração**

## **Totali Commerce Web**

Configurações > Parâmetros > Parâmetros Gerais

De acordo com o Decreto 7.212, de 15 de Junho de 2010, art. 416, inciso XIV tem-se a configuração para que devoluções de compras sejam emitidas sem destaque do imposto IPI, informando-o somente em [ ***Informações Complementares***].

A configuração será aplicada somente para o **CFOP 5949 – Outras Saídas.**

![](http://docs.eme4.inf.br/wp-content/uploads/2020/04/art_416_inc_XIV.png)

No Totali Web deve-se incluir o parâmetro [ ***RETIRAR_IPI_CFOP5949*** ].

| Clique [aqui](http://intra.totall.com.br:8080/wiki/index.php/Par%C3%A2metros_de_Configura%C3%A7%C3%A3o) para mais informações sobre configurações no Totali Web.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/04/commerceweb.jpg)

# **Utilização**

## **Devolução de Compras**

Após configuração no Totali Web, realizar uma carga no Totali Server e recebê-la no Totali Checkout.

Na tela [ ***Devolução de Compras*** ] ( F5 + F2 + B ) selecionar uma compra com IPI nos produtos.

Em [ ***Dados Iniciais***] selecionar a natureza de operação [ ***5949-00*** ] ou [ ***6949-00*** ] e finalizar a devolução.

A compra será emitida sem calcular os tributos do IPI nos itens e totais.

Nos dados adicionais da Nota Fiscal será emitida a informação “**Valor IPI: xx,xx IPI destacado nos termos do artigo 416, inciso XIV do Decreto 7.212/2010**“.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/04/checkout.jpg)
