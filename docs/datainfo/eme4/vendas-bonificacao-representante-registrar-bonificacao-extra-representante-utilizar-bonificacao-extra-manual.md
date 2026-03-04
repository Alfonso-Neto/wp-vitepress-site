---
title: EME4 – Vendas – Bonificação Representante – Registrar Bonificação
  Extra Representante – Utilizar Bonificação Extra Manual
date: '2021-08-25'
description: EME4 – Versão 05.09.00 | Controle de bonificação para representantes
  de forma manual ou através de integração do Força de Vendas (Gamatec).
categories:
- EME4
- EME4 Vendas
tags:
- Bonificações
- Gamatec
- Importações
- NotasFiscaisVendas
slug: vendas-bonificacao-representante-registrar-bonificacao-extra-representante-utilizar-bonificacao-extra-manual
featured_image: ''
---

**EME4 – Versão 05.09.00**| Controle de **bonificação para representantes** de forma manual ou através de integração do Força de Vendas (Gamatec).

# **Configuração**

## **Tipos de Documentos**

### **Pedidos Vendas**

Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas

Criar/editar pedido de venda.

Nas abas [ ***Partes Documento***], [***Geral***], [***Geral***] marcar [***Utilizar Bonificação Extra Manual***] e [***Confirmar*** ].

![](/images/2021/08/Boni_Extra-1.png)

### **Notas Fiscais**

Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais

Criar/editar tipo de documento nota fiscal de vendas.

Nas abas [ ***Partes Documento***], [***Geral***], [***Geral***] marcar [***Utilizar Bonificação Extra Manual***] e [***Confirmar*** ].

![](/images/2021/08/Boni_Extra-2.png)

## **Registrar Pedidos Vendas**

Vendas > Pedidos Vendas > Registrar Pedidos Vendas

Ao criar o pedido de vendas, nas abas  [ ***Resumo***], [***Produtos***] é possível, então, informar [***Bonificação Extra*** ].

Exemplo 1.

![](/images/2021/08/Boni_Extra-3-1.png)

Exemplo 2.

![](/images/2021/08/Boni_Extra-7-1.png)

| A **bonificação extra** pode ter origem, também, na Importação de Pedidos de Vendas Gamatec (Vendas > Importação Gamatec > Importação Pedidos Vendas). 

Exemplo de pedido de vendas Gamatec com bonificação extra (tabela GAMA_PEDIDO, campo BONEXTRA).

![](/images/2021/08/Boni_Extra-10-1.png)

![](/images/2021/08/Boni_Extra-13-1.png)

![](/images/2021/08/Boni_Extra-14_-1.png)

## **Registrar Notas Fiscais**

Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais

O campo [ ***Bonificação Extra***] pode ser preenchido:

**1.manualmente**;

**2.**ao clicar em [***Ações***], [***Carregar Itens Pedido Vendas*** ] e;

**3.**ao** Gerar Faturamento Direto do Pedido**.

**1. Manualmente**:

![](/images/2021/08/Boni_Extra-12-1.png)

**2.**Clicar em [***Ações***], [***Carregar Itens Pedido Vendas*** ] (Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais):

![](/images/2021/08/Boni_Extra-4-1.png)

![](/images/2021/08/Boni_Extra-5.png)

![](/images/2021/08/Boni_Extra-6.png)

**3.Gerar Faturamento Direto do Pedido** (Vendas > Faturamento > Gerar Faturamento Direto do Pedido):

![](/images/2021/08/Boni_Extra-8-1.png)

![](/images/2021/08/Boni_Extra-9-1.png)

Ao [ ***Confirmar***] a Nota Fiscal de Vendas, na integração de vendas, o sistema avalia a necessidade de incluir  [***Bonificação Extra Representante*** ].

A bonificação será gerada se:

**1.**[***Utilizar Bonificação Extra Manual*** ] esteja marcado no Tipo de Documento Nota Fiscal de Venda e;

**2.**[***Bonificação Extra*** ] seja diferente de “zero” na Nota Fiscal de Venda (com natureza crédito para valores positivos e débito para negativos).

## **Registrar Bonificação Extra Representante**

Vendas > Bonificação Representante > Registrar Bonificação Extra Representante

Na grid [ ***Ocorrências de Bonificações Extras Representantes***] tem-se as bonificações geradas com a coluna [***Automático*** ] marcada.

![](/images/2021/08/Boni_Extra-11_.png)

## **Considerações Importantes**

Caso a Nota Fiscal de Vendas seja:

- **cancelada**, a Bonificação Extra Representante será excluída;

- **alterada**, a Bonificação Extra Representante será excluída e gerado novo registro com valor atualizado;

- **devolvida** (Vendas > Notas Fiscais Devolução Vendas > Registrar Devolução de Venda), ao executar a Integração de Vendas, a Bonificação Extra Representante será gerada com natureza inversa à Nota Fiscal de Vendas de origem.

| O **cancelamento da Nota Fiscal de Vendas** com Bonificação Extra Representante gera sempre uma devolução total.

| **Não** é indicado devolver/cancelar parcialmente uma Nota Fiscal de Vendas com Bonificação Extra Manual.

![](/images/2021/03/Logo_Gest_2.png) 2021062317
