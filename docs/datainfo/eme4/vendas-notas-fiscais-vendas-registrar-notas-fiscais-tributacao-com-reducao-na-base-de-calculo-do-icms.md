---
title: EME4 – Vendas – Notas Fiscais Vendas – Registrar Notas Fiscais
  – Tributação com Redução na Base de Cálculo do ICMS
date: '2021-12-22'
description: EME4 | Configuração de tributação com redução na base de cálculo do ICMS.
categories:
- EME4
- EME4 Vendas
tags:
- ICMS
- Impostos
- NotasFiscaisVendas
- Tributações
slug: vendas-notas-fiscais-vendas-registrar-notas-fiscais-tributacao-com-reducao-na-base-de-calculo-do-icms
featured_image: ''
---

**EME4**| Configuração de **tributação com redução na base de cálculo do ICMS**.

# **Configuração**

| Exemplo:
    Tributação – **Redução de Base de Cálculo do ICMS de 75%**;    Clientes –** Santa Catarina**;
    Produto – **0435 – Telha ZN**.

## **Tabelas Reduções ICMS**

Elementos Fundamentais > Impostos > Tabelas Reduções ICMS

Clicar em [ **+** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-1.png)

Informar [ ***Descrição***] e [***Confirmar*** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-2.png)

![](/images/2021/12/ReducaoBaseCalculoICMS-3.png)

## **Tributações Estaduais ICMS**

Elementos Fundamentais > Impostos > Tributações Estaduais ICMS

Criar/editar tributação estadual ICMS.

![](/images/2021/12/ReducaoBaseCalculoICMS-4.png)

Selecionar [ ***Aplicar % de Redução do ICSM Sobre***] =**Base de Cálculo do ICMS**.

![](/images/2021/12/ReducaoBaseCalculoICMS-5.png)

Na aba [ ***Percentuais Reduções ICMS***] clicar em [**+** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-6.png)

Selecionar [ ***Tabela Redução ICMS***] =**75%**.

Informar [ ***Percentual Venda Contribuinte***], [***Percentual Venda Não Contribuinte***], [***Percentual Compra***] e [***Confirmar*** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-7.png)

![](/images/2021/12/ReducaoBaseCalculoICMS-8.png)

## **Tributações Produtos**

Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos

Clicar em [ **+** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-9.png)

Informar [ ***Descrição***] e [***Data Validade Inicial/Final*** ].

Selecionar [ ***Situação***] =**Ativo** e [***Tributação Unidade Padrão***] =**Normal.**

Marcar [ ***Liberado para Uso*** ].

Em **Tributação Saída **, na aba [***ICMS***] selecionar [***Tab. Red. ICMS Saída***] =**75%**(tabela criada em Tributações Estaduais ICMS) e [***Confirmar*** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-10.png)

## **Tributações Famílias Produtos**

Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Famílias Produtos

Selecionar produto.

Em [ ***Tributações***] clicar em [**+** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-11a.png)

Informar [ ***Data Início Vigência***], selecionar [***Classificação TIPI***], [***Tributação Produto***], [***Confirmar***] e [***Aplicar*** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-11b.png)

![](/images/2021/12/ReducaoBaseCalculoICMS-11c.png)

| Ao incluir a **tributação na família produto** é possível visualizá-la, também, no **produto** (em Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos).

![](/images/2021/12/ReducaoBaseCalculoICMS-14.png)

# **Utilização**

## **Registrar Notas Fiscais**

Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais

Incluir Nota Fiscal de Venda.

| Conforme configurações anteriores, UF do cliente deve ser **SC.**

Nas abas [ **Item Produto**], [**Item Produto**] selecionar [***Produto***] =**292 – Telha ZN**.

Informar [ ***Quantidade***] e [***Valor Unitário*** ].

![](/images/2021/12/ReducaoBaseCalculoICMS-12-1.png)

Nas abas [ ***Tributação Produto***], [***ICMS***], [***Geral***] é possível visualizar, então, [***Tab. Red. ICMS***] =**75%**, [***Percentual Red. ICMS***] =**75%** e [***Base ICMS***] =**25,00**.

![](/images/2021/12/ReducaoBaseCalculoICMS-13.png)
