---
title: Vendas – Pedidos Vendas – Registrar Números de Série Itens –
  Número Série Entrada
date: '2021-10-25'
description: EME4 – Versão 05.10.00 | Registro de números de séries em itens
  de produtos de pedidos de venda e geração de Nota Fiscal de Compras.
categories:
- EME4
- EME4 Vendas
tags:
- NúmerosSérie
- PedidosVendas
slug: vendas-pedidos-vendas-registrar-numeros-de-serie-itens-numero-serie-entrada
featured_image: ''
---

**EME4 – Versão 05.10.00**| Registro de **números de séries** em itens de produtos de pedidos de venda e geração de Nota Fiscal de Compras.

# **Configuração**

## **Registrar Números de Série Itens**

Vendas > Pedidos Vendas > Registrar Números de Série Itens

Selecionar [ ***Pedido*** ]

Os pedidos de vendas listados possuem:

- [ ***Digitação***] =**Confirmado**;

- no mínimo, um **Item Produto Pedido Venda** que controla número de série;

- itens que controlam, mas ainda não possuem **números de série cadastrados**.

![](/images/2021/10/PedidoNroSerie1.png)

Ao selecionar o [ ***Pedido*** ], os itens produto pedido venda que controlam número de série, e ainda não possuem número de série, são listados na grid.

Selecionar o item produto pedido venda e clicar em [ **+** ] (para incluir o número de série).

Informar [ ***Número Série Entrada***], [***Validade Garantia***] e [***Confirmar*** ].

| **IMPORTANTE**

Não é obrigatório informar números de série em todos os itens;

Número de séries não podem ser repetidos;

Itens devem possuir números de série conforme [ ***Quantidade*** ] (ex.: Quantidade Itens Produto Pedido Venda = 2, então, 2 números de série diferentes).

![](/images/2021/10/PedidoNroSerie2a.png)

Ao [ ***Confirmar***] serão gerados os números de série no item do pedido e, também, a** Nota Fiscal de Compras**.

![](/images/2021/10/PedidoNroSerie3.png)

# **Utilização**

## **Registrar Notas Fiscais de Compras**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compras

A **Nota Fiscal de Compras** gerada a partir do pedido/itens possui os números de série de entrada cadastrados e [***Lote***] =**Padrão**.

![](/images/2021/10/PedidoNroSerie4.png)

| **Não são feitas validações ref. exclusão manual** de números de série do item de pedido de venda. Desta forma, nessa situação, o usuário deve inserir manualmente o novo número de série no Pedido de Vendas (em Vendas > Registrar Pedidos Vendas).

![](/images/2021/09/LogoGesti.png) 2021089863
