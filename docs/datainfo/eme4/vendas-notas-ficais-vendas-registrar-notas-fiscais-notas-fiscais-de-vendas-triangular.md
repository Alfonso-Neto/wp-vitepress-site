---
title: EME4 – Vendas – Notas Ficais Vendas – Registrar Notas Fiscais
  – Notas Fiscais de Vendas Triangular
date: '2019-06-26'
description: Geração de Notas Fiscais de Vendas Triangular.
categories:
- EME4
- EME4 Vendas
- Remessas
tags:
- NotasFiscaisRemessas
- NotasFiscaisVendas
- NotasFiscaisVendasTriangular
- Remessas
slug: vendas-notas-ficais-vendas-registrar-notas-fiscais-notas-fiscais-de-vendas-triangular
featured_image: ''
---

Geração de **Notas Fiscais de Vendas Triangular**.

# **Configuração**

## **Registrar Pedidos de Vendas**

Vendas > Pedidos de Vendas > Registrar Pedidos de Vendas

Para efetuar o processo de nota triangular é necessário informar [ ***Identificação Entrega*** ] no Pedido de Vendas.

| O cliente é informado no cabeçalho do documento e em [ ***Identificação Entrega*** ] onde o produto será entregue.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular001.png)

| Antes de gerar a nota de venda é importante verificar no tipo de documento se ele está parametrizado para **não movimentar estoque**.

## **Tipos de Documentos – Notas Fiscais**

Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais

Em [ ***Estoque Vendas***], selecionar [***Forma Integração***] =**Não Integra**.

| O ideal é ter um tipo de documento de venda somente para esta operação.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular007-2.png)

## **Tipos de Documentos – Remessa Saída**

Elementos Fundamentais > Tipos de Documentos > Remessa/Retorno > Remessa Saída

| A **Nota Fiscal de Remessa de Saída** irá efetuar a movimentação de estoque.

Em [ ***Integração Documento***], [***Estoque Vendas***] marcar [***Forma Integração***] =**Automático** e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular008-1.png)

# **Utilização**

## **Registrar Notas Fiscais**

Vendas > Notas Ficais Vendas > Registrar Notas Fiscais

Ao gerar a Nota Fiscal de Vendas informar o mesmo cliente do Pedido de Vendas e [ ***Carregar Itens Pedido Vendas*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular002.png)

Em [ ***Dados Entrega***], [***Geral***] será mostrada [***Identificação de Entrega*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular003.png)

## **Registrar Notas Remessa**

Remessas > Notas Fiscais Remessas Enviadas> Registrar Notas Remessa

Após emitir a Nota Fiscal de Vendas é necessário efetuar a emissão da Nota Fiscal de Remessa.

Ao contrário do Pedido e da Nota Fiscal de Vendas, **o cliente da Nota Fiscal de Remessa deve ser o destinatário da entrega **, isto é, o mesmo informado em [***Identificação Entrega*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular004.png)

Clicar em [ ***Carregar Itens Nota Vendas Triangular*** ] para carregar os itens da Nota Fiscal de Vendas.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular005.png)

Em seguida, [ ***Transportar*** ] os itens para a remessa.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/NFTriangular006.png)

Conferir as informações, fazer os ajustes caso necessários e [ ***Confirmar*** ] a Nota Fiscal de Remessa.
