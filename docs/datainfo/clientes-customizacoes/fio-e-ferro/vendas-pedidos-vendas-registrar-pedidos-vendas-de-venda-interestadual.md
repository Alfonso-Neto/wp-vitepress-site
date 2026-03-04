---
title: EME4 – Vendas – Pedidos Vendas – Registrar Pedidos Vendas –
  % de Venda Interestadual
date: '2021-09-03'
description: EME4 – Versão 05.09.00 | Pedidos de Vendas com % ICMS FCP  e %
  de Venda Interestadual considerados/somados nos encargos do item no cálculo de margem
  de lucro por item/documento caso UFs da filial e do cliente forem diferentes.
categories:
- EME4
- EME4 Elementos Fundamentais
- EME4 Vendas
- Fio e Ferro
tags:
- PedidosVendas
- Tributações
slug: vendas-pedidos-vendas-registrar-pedidos-vendas-de-venda-interestadual
featured_image: ''
---

**EME4 – Versão 05.09.00**| Pedidos de Vendas com **% ICMS FCP** e**% de Venda Interestadual** considerados/somados nos encargos do item no cálculo de margem de lucro por item/documento caso UFs da filial e do cliente forem diferentes.

# **Configuração**

## **Pessoas Jurídicas**

Elementos Fundamentais > Relacionamentos > Pessoas Jurídicas

Editar a Pessoa Jurídica da Filial (no exemplo, Pessoa Jurídica “4” com papel relacionamento Filial “1”).

![](/images/2021/09/PedidodeVenda_FCP-1a-1.png)

Na aba [ ***Informações***] incluir um registro com [***Tipo Informação***] =** Outros **e [***Descrição*** ] = Texto + PERCENC_VENDAINTER.

**IMPORTANTE**

– Texto é opcional e livre servindo apenas como descritivo.

– Tag deve ser **PERCENC_VENDAINTER**. Havendo erros no nome da tag, o tributo sobre vendas interestaduais não incidirá sobre o Pedido de Vendas.

– Valor percentual do tributo deve estar, obrigatoriamente, entre **[ ]** (colchetes).

![](/images/2021/09/PedidodeVenda_FCP-2.png)

# **Utilização**

## **Registrar Pedidos Vendas**

Vendas > Pedidos Vendas > Registrar Pedidos Vendas

### **Exemplo 1.**

UF [ ***Filial***] = UF [***Cliente*** ] = Espírito Santo.

Ao registrar o Pedido de Venda para UFs de [ ***Filial***] e [***Cliente***] iguais, [***% Margem de Lucro*** ] será calculado sem considerar o tributo de venda interestadual (no caso, 6%).

![](/images/2021/09/PedidodeVenda_FCP-3.png)

| Vale lembrar que na aba [ ***Comissão***], ao clicar em [***Ações***] [***Recalcular Comissão***], os valores de comissão recalculados influenciam, também, em [***% margem de Lucro*** ].

![](/images/2021/09/PedidodeVenda_FCP-4.png)

### **Exemplo 2.**

UF [ ***Filial***] = Espírito Santo e UF [***Cliente*** ] = Santa Catarina.

Ao registrar o Pedido de Venda para UFs de [ ***Filial***] e [***Cliente***] diferentes, [***% margem de Lucro*** ] será calculado e considerará o tributo de venda interestadual (no caso, 6%).

![](/images/2021/09/PedidodeVenda_FCP-5.png)![](/images/2021/09/PedidodeVenda_FCP-6.png)

| [ ***% ICMS FCP – Próprio***] = 10% refere-se à aba [***Alíquotas ICMS***], campo [***Percentual FCP Próprio*** ] (Elementos Fundamentais > Impostos > Tributações Estaduais ICMS).

![](/images/2021/09/PedidodeVenda_FCP-7.png)

![](/images/2021/03/Logo_Gest_2.png) 2021078807
