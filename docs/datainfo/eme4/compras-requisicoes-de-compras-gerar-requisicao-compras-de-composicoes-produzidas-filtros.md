---
title: EME4 – Compras – Requisições de Compras – Gerar Requisição
  Compras de Composições Produzidas – Filtros
date: '2020-07-15'
description: EME4 – Versão 05.03.00 | Opções permitem filtrar requisições de
  compras por produtos, serviços, pedidos de venda, ordens de produção, produto produzido,
  entre outras.
categories:
- EME4
- EME4 Compras
tags:
- Composições
- RequisiçõesCompras
slug: compras-requisicoes-de-compras-gerar-requisicao-compras-de-composicoes-produzidas-filtros
featured_image: ''
---

**EME4 – Versão 05.03.00**| Opções permitem **filtrar requisições de compras** por produtos, serviços, pedidos de venda, ordens de produção, produto produzido, entre outras.

# **Configuração**

## **Manter Produtos das Composições Produzidas**

Produção > Manutenção Produtos/Serviços/Composição > Manter Produtos das Composições Produzidas

Nas abas [ ***Composição***], [***Outros Dados***], marcar a opção [***Serviço*** ] para identificar que o item da composição refere-se a um serviço.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/Produção_ComposiçãoServiço-1.png)

# **Utilização**

## **Gerar Requisição Compras de Composições Produzidas**

Compras > Requisições de Compras > Gerar Requisição Compras de Composições Produzidas

Campos [ ***Tipo Documento***] e [***Nro. Documento***] são filtrados conforme o que é selecionado no campo [***Origem*** ].

Campo [ ***Item*** ] permite selecionar “Produto”, “Serviço” ou “Produto/Serviço”.

Campo [ ***Origem*** ] permite selecionar “Pedido de Venda” ou “Ordem de Produção”.

Permite, ainda, filtrar por [ ***Produto Produzido*** ].

![](/images/2020/07/Producao_ComposicaoServico-2.png)

**Quantidade a Requisitar**: campo editável onde deve ser informada a quantidade que será requisitada antes de gerar a requisição de compra.

| **Quantidade a Requisitar** considera [***Qdade Requisitada***], [***Qdade Solicitada***], [***Saldo Estoque***] e [***Qdade Ordem Compra*** ].

**Qdade Requisitada**: quantidade de requisições já registradas.

**Qdade Solicitada**: quantidade requisitada mais o saldo estoque.

**Saldo Estoque**: saldo em estoque por almoxarifado.

| Ao gerar requisição, o **Saldo Estoque** considera o saldo em ordem de compra somente se em Elementos Fundamentais > Estrutura Interna > Empresas, na aba [***Critérios Saldo Disponível Pedido***], o campo [***Disponível Pedido – Ordem Compra*** ] estiver marcado.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/Producao_ComposicaoServico-3.png)

**Qdade Ordem Compra**: quantidade do produto que já está em ordem de compra.

| Lembre-se que, ao **selecionar mais de um item** e gerar a requisição de compras, será gerada uma requisição para cada item.

![](/images/2021/03/Logo_Gest_2.png) 2019127316
