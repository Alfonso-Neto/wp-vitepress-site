---
title: EME4 – Compras – Requisições de Compras – Gerar Ordem/Cotação
  de Compra – Geração Parcial Ordem/Cotação
date: '2019-04-25'
description: EME4 – Versão 04.03.00 | Geração parcial de Cotação/Ordem de Compra
  a partir da Requisição de Compra.
categories:
- EME4
- EME4 Compras
tags:
- Compras
- CotaçõesCompras
- OrdensCompras
- RequisiçõesCompras
slug: compras-requisicoes-de-compras-gerar-ordem-cotacao-de-compra-geracao-parcial-ordem-cotacao
featured_image: ''
---

**EME4 – Versão 04.03.00**| Geração parcial de **Cotação/Ordem de Compra** a partir da Requisição de Compra.

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Para fazer habilitar a geração parcial de Ordem/Cotação de compra, é necessário habilitar nos parâmetros empresa, [ ***Compras***], [***Compras***], aba [***Requisição/Solicitação Compra***], marcar o parâmetro [***Habilitar Geração Parcial Ordem/Cotação***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/ParaEmpresa_GerarParcial-1.png)

# **Utilização**

## **Requisitar Compras**

Compras > Requisições de Compras > Requisitar Compras

***Qtde. Cotação***: quantidade que foi gerada para cotação de compras;

***Qtde. Ordem***: quantidade que foi gerada para ordem de compras.

![](/images/2019/04/requisição-de-compra_Original-1.png)

***Sigla Sistema Origem:***

***M3***: digitação direta pelo EME4;

***SF***: enviada para o EME4 pelo Sysfocus.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/requisição-de-compra_Original_grid-1.png)

## **Gerar Cotação de Compra**

Compras > Requisições de Compras > Gerar Cotação de Compra

No exemplo, abaixo, o produto possui [ ***Qtde Solicitada***] de 250 e serão geradas para cotação de compra apenas 100 unidades.

Informar a quantidade em [ ***Qtde Liberada***].

| Caso não seja informado valor e o item for marcado será gerada a quantidade total.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/gerar_cotacaocompra-1.png)

## **Gerar Ordens de Compra**

Compras > Requisições de Compras > Gerar Ordens de Compra

No exemplo, abaixo, o produto possui [ ***Qtde Solicitada*** ] de 249 (quantidade pendente) e serão geradas para ordem de compra apenas 100 unidades.

Informar a quantidade em [ ***Qtde Liberada***].

| Caso não seja informado valor e o item for marcado será gerada a quantidade total.

![](/images/2019/04/gerar_ordemCompra-1-1.png)

## **Cancelar Item Ordem Compra**

Ordens de Compra > Cancelar Item Ordem Compra

Caso seja feito o cancelamento da ordem de compra, a quantidade cancelada retorna para requisição de compra, para poder ser gerado novamente Cotação/Ordem de Compra.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/Cancelar_Item_Ordem_compra-1.png)

## **Consultar Rastreabilidade Ordens Compra**

Compras > Ordens de Compra> Consultar Rastreabilidade Ordens Compra

Permite o rastreamento do processo da ordem de compra.

A consulta deve ser feita pela Ordem de Compra, sendo necessário fazer algum filtro para listá-la.

1.  Requisição de Compra  – Cotação de Compra – Ordem de Compra – Nota Fiscal de Compra:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/fluxoRestreamentoOrdemCompra-1.png)

2. Requisição de Compra – Ordem de Compra – Nota Fiscal de Compra:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/fluxoRestreamentoOrdemCompra2-1.png)
