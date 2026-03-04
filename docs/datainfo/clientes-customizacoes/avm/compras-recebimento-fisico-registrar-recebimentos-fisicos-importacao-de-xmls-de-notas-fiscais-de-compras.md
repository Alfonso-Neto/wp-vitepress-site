---
title: EME4 – Compras – Recebimento Físico – Registrar Recebimentos
  Físicos – Importação de XMLs de Notas Fiscais de Compras
date: '2021-02-24'
description: EME4 – Versão 05.06.00 | Recebimento físico de produtos vinculado
  ao registro/importação de XMLs de Notas Fiscais de Compras com controle de entrada
  de lotes.
categories:
- AVM
- EME4
- EME4 Compras
tags:
- Lotes
- NotasFiscaisCompras
- Recebimentos
- XMLs
slug: compras-recebimento-fisico-registrar-recebimentos-fisicos-importacao-de-xmls-de-notas-fiscais-de-compras
featured_image: ''
---

**EME4 – Versão 05.06.00**| Recebimento físico de produtos vinculado ao registro/importação de XMLs de **Notas Fiscais de Compras** com controle de entrada de lotes.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Compras > Recebimentos Físicos

Criar/editar um tipo de documento recebimento físico.

Nas abas [ ***Integração Documento***], [***Estoque Compras***], selecionar [***Forma Integração***] =***Automático***, marcar [***Atualiza Qtde. Física ao invés de Bloqueado Compras***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_1_.png)

| É imprescindível selecionar [ ***Forma Integração***] =***Automático*** , pois ao integrar uma Nota Fiscal vinculada a um recebimento, a transação da Nota Fiscal irá atualizar as informações da transação do recebimento físico (como custo médio e preço de custo).

Com o parâmetro [ ***Atualiza Qtd.Física ao invés de Bloqueado Compras***] marcado e [***Forma Integração***] =**Automático**, ao registrar um recebimento físico será criada uma transação de saldo para o(s) produto(s) do recebimento físico que atualizará a quantidade física do estoque.

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Em [ ***Compras***], [***Compras***], na aba [**Geral**], marcar [***Vincular Recebimento Físico na Integração***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_3.png)

Com o parâmetro [ ***Vincular Recebimento Físico na Integração***] marcado, ao registrar/importar uma nota fiscal de compra, o sistema vinculará o recebimento físico correspondente com o número da nota fiscal, fornecedor e filial e os itens através do produto, valor unitário e quantidade.

Caso o parâmetro [ ***Atualiza Qtde. Física ao invés de Bloqueado Compras***] marcado, não será criada uma transação saldo para a nota fiscal de compra (mesmo que o Tipo de Documento da Nota Fiscal de Compras tenha integração Estoque Compras configurada).

## **Famílias Produtos**

Elementos Fundamentais > Produtos > Famílias Produtos

Criar/editar a família produto.

Nas abas [ ***Outros Dados***], [***Geral***], ao marcar [***Utiliza Lote***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_3-1.png)

| Ao marcar [ ***Utiliza Lote***] e [***Entrada do Lote Bloqueada***], ao informar o lote da família produto no recebimento físico, este ficará com [***Situação Lote***] =***Bloqueado***e, portanto, dependerá de liberação para que seja possível movimentá-lo. A** liberação do produto/lote** deve ser feita em Elementos Fundamentais > Produtos > Lotes > Manutenção Lotes.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_9.png)

# **Utilização**

## **Registrar Recebimentos Físicos**

Compras > Recebimento Físico > Registrar Recebimentos Físicos

Registrar o recebimento físico ref. a Nota Fiscal de Compra (no caso, NF 312.924).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_4.png)

## **Importar Nota Fiscal Eletrônica (Compra)**

Integração Externa > Integração NFe > Importar Nota Fiscal Eletrônica (Compra)

Importar o XML da Nota Fiscal de Compra.

![](/images/2021/02/AtualizarQtdeFisica_6-1.png)

## **Registrar Notas Fiscais de Compras**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compras

Após a importação do XML é possível consultar a Nota Fiscal de Compra em [ ***Registrar Notas Fiscais de Compras*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_7.png)

## **Consultar Estoque de Produtos Estoque**

Estoque > Consultar Estoque de Produtos Estoque

Nas abas [ ***Saldo Filial Produto***], [***Saldo Filial***] é possível consultar a [***Quantidade Física*** ] do produto em estoque.

![](/images/2021/02/AtualizarQtdeFisica_8-1.png)

| Note que, como no Tipo de Documento (Elementos Fundamentais > Tipos de Documentos > Compras > Recebimentos Físicos), o parâmetro [ ***Atualiza Qtde. Física ao invés de Bloqueado Compras***] está marcado, a [***Quantidade Física***] é atualizada (59.605 + 1.376 = 60.981) e a [***Quantidade Bloqueado Compras*** ] é mostrada zerada.

## **Consultar Ficha Movimentação Estoque**

Estoque > Consultar Ficha Movimentação Estoque

Ao informar [ ***Período Emissão***], selecionar [***Filial***] e [***Produtos***] e [***Filtrar***] é possível consultar os [***Saldos Iniciais***] e [***Saldos Atuais*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/AtualizarQtdeFisica_5.png)

![](/images/2021/03/Logo_Gest_2.png) 2020111675
