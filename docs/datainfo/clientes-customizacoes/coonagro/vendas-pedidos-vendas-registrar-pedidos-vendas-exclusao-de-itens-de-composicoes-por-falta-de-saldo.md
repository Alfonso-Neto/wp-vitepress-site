---
title: Vendas – Pedidos Vendas – Registrar Pedidos Vendas – Exclusão
  de Itens de Composições por falta de Saldo
date: '2021-12-09'
description: EME4 – Versão 05.11.00 | Clonagem ou alteração da quantidade do
  item de produto com verificação dos itens das composições, excluindo-os caso não
  possuam saldo suficiente para atender o pedido de vendas.
categories:
- Coonagro
- EME4
- EME4 Vendas
tags:
- Composições
- PedidosVendas
- ProcessosIndustrialização
slug: vendas-pedidos-vendas-registrar-pedidos-vendas-exclusao-de-itens-de-composicoes-por-falta-de-saldo
featured_image: ''
---

**EME4 – Versão 05.11.00**| Clonagem ou alteração da quantidade do item de produto com **verificação dos itens das composições**, excluindo-os caso não possuam saldo suficiente para atender o pedido de vendas.

# **Utilização**

## **Processo Industrialização Cooperado**

Vendas > Processo Industrialização Cooperado

Considere o [ ***Nro Contrato***] =**2 **, [***Filial***] =**3** e [***Produto***] =**Fosfato Monoamônico** com [***Saldo Qdade PV***] =**87,40**.

![](/images/2021/12/ProcessoIndust_Saldo-4.png)

## **Registrar Pedidos Vendas**

Vendas > Pedidos Vendas > Registrar Pedidos Vendas

### **Clonar Pedido de Vendas**

Ao **clonar um pedido de vendas** com composições (e, conforme exemplo, que possui o produto Fosfato Monoamônico) são verificadas as quantidades de todos os itens constantes na aba [***Composições*** ].

![](/images/2021/12/ProcessoIndust_Saldo-1.png)

Será mostrada **mensagem** caso um ou mais itens não possuam saldos suficientes nos processos/contratos.

![](/images/2021/12/ProcessoIndust_Saldo-5.png)

![](/images/2021/12/ProcessoIndust_Saldo-2.png)

E nas abas [ ***Produto***], [***Info. Proc. Industrialização***], [***Composições*** ], o item da composição sem saldo suficiente (no caso, Fosfato Monoamônico) não será clonado/inserido.

![](/images/2021/12/ProcessoIndust_Saldo-3.png)

### **Alterar Quantidade**

Em um pedido de vendas com composições, na aba [ ***Produto***], ao alterar [***Quantidade*** ] e caso não possua saldo suficiente para atender o pedido de vendas:

**1.**é** mostrada mensagem** de alerta;

![](/images/2021/12/ProcessoIndust_Saldo-6b.png)

![](/images/2021/12/ProcessoIndust_Saldo7.png)

**2.**apresentadas informações sobre o Item Produto, Composição, Processo, Qdade Unitária Prevista, Qdade Total Necessária e Saldo) nas abas [***Produto***], [***Info. Proc. Industrialização***] [***Geral***], campo [***Inconsistências Transporte*** ] e;

![](/images/2021/12/ProcessoIndust_Saldo8.png)

**3.excluído** o item (ou itens) da composição sem saldo suficiente (no caso, Fosfato Monoamônico).

![](/images/2021/12/ProcessoIndust_Saldo-7.png)

![](/images/2021/09/LogoGesti.png) 2021118584
