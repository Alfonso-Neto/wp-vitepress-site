---
title: Totali Order – Tabela de Preço pela Categoria do Cliente
date: '2021-04-20'
description: Totali Order – Versão 6.1A | Possibilidade de utilizar a tabela
  de preço de forma automática de acordo com a categoria do cliente.
categories:
- Totali Order
tags:
- Clientes
- Preços
slug: totali-order-tabela-de-preco-pela-categoria-do-cliente
featured_image: ''
---

**Totali Order – Versão 6.1A**| Possibilidade de **utilizar a tabela de preço de forma automática** de acordo com a categoria do cliente.

# **Configuração**

## **Parâmetros Gerais**

Totali Commerce WEB > Configurações > Parâmetros > Parâmetros Gerais

Marcar o parâmetro [ ***Seleção automática da tela de preço pela categoria de cliente no Order (Desktop***) ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/configTabelaPreco.png)

## **Categoria**

Totali Config > Parceiro > Categoria

Cadastrar as categorias.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/cadCategoria.png)

## **Cadastro**

Totali Backoffice > Principal > Parceiro > Cadastro

Informar a categoria do cliente.

Exemplo: [ ***Categoria***] =**Boleto Parcelado**, onde a tabela de preço terá um acréscimo por se tratar de cliente que compra parcelado.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/CadCliente.png)

## **Lista de Preços**

Totali Backoffice > Tabelas > Lista de Preços

Informar a categoria da lista de preços.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/lista_preco.png)

| A **categoria** será considerada na seguinte ordem (Categoria 1, Categoria 2 e Categoria 3)

Como é permitido ter uma ou mais listas de preços para as mesmas categorias, o sistema irá trazer por padrão sempre a primeira da lista encontrada.

# **Utilização**

Ao informar um cliente que possui uma categoria vinculada à tabela de preços será selecionada, automaticamente, a tabela de preços.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/vendaOrder.gif)

Quando efetuar a troca do cliente (quando a venda já possuir itens informados) será feita a troca da lista de preços e os preços dos itens serão atualizados.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/AlterandovendaOrder.gif)
