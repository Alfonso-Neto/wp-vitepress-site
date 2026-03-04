---
title: Totali Order Web – Separação de Mercadorias – Tipos de Entrega
date: '2020-06-09'
description: Totali Commerce Web | Orçamento e conferência/separação dos itens para
  posterior realização de venda no caixa a fim de garantir a entrega dos itens corretos
  ao comprador.
categories:
- Totali Order Web
tags:
- Mercadorias
slug: totali-order-web-separacao-de-mercadorias-tipos-de-entrega
featured_image: ''
---

**Totali Commerce Web**| Orçamento e **conferência/separação dos itens** para posterior realização de venda no caixa a fim de garantir a entrega dos itens corretos ao comprador.

| Totali Commerce – Versão 6.0C (ou superior)

| Totali PoS – Versão  15.0I (ou superior)

# **Configuração**

## **Commerce Web – Parâmetros Gerais**

Configurações > Parâmetros > Parâmetros Gerais

Para que a separação de mercadorias seja possível no Totali PoS é necessário aplicar os parâmetros:

- ***USA_ORDER_DESK_WEB***  – para utilização do Totali Order Web;
- ***SEPARAR_TIP_3***– para que seja permitida a separação de mercadoria quando [***Tipo de Entrega***] =**Retira no Depósito**;
- ***VEN_DAV_SEPARADAS*** – vender no Totali PoS somente itens de pré-vendas que foram separados;
- ***TIPENT_ITEM_POS***  – permite que os itens aceitem política de entrega.

## **Totali Backoffice – Tipos de Entrega**

Principal > Tabelas > Tipos de Entrega

Selecionar quais opções irão ficar disponíveis para utilização no sistema.

Marcar  [ ***Retira no Depósito***] e [***Loja Entrega*** ].

![](/images/2020/06/Tipos_de_entrega.png)

# **Utilização**

## **Order Web – Orçamento**

Ao efetuar o orçamento, selecionar  [ ***Tipo de Entrega***] =**Retira no Depósito** ou **Loja Entrega**.

Caso não seja selecionada uma destas opções, o padrão será [ ***Tipo de Entrega***] =**Cliente Leva** (isto é, sem separação de mercadoria).

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/tipo-entrega.gif)

Pressionar F6 para selecionar o tipo de entrega do próximo item.

Caso exista a opção de um outro produto ter um tipo de entrega diferente deve-se alterar antes de passar o código do produto.

Se o tipo de entrega for o mesmo para todos os itens, não existe necessidade de alteração, pois seguirá o tipo de entrega definido no início do orçamento.

| O [ ***Tipo de Entrega***  ] =** Retira no Depósito** imprime extrato dos itens do orçamento.

## **Commerce Web – Separação de Mercadorias**

Separação > Separação de Mercadorias

Após o orçamento finalizado será apresentado registro na coluna referente ao tipo de entrega.

A coluna [ ***Entregas***] refere-se às vendas que serão entregues pela loja e [***Retirar no Depósito*** ] refere-se às vendas que o cliente vai retirar no depósito da loja.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/commerceweb2.jpg)

Ao clicar em um dos registros irá abrir a tela de separação de mercadorias.

## **Totali PoS – Venda**

Após o orçamento separado será possível realizar a venda do mesmo no Totali PoS.

Pressionar F7 (Pré-Venda) e selecionar o orçamento.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/POS2.jpg)

Itens não separados vão apresentar o ícone ![](/images/2020/02/Alerta.png) e a mensagem [ **Separação não realizada RD (retira no depósito)** ].

Itens separados parcialmente serão apresentados normalmente na tela conforme sua quantidade separada (no exemplo, no item 4 foi separada somente 1 unidade).

Itens separados, mas não escolhidos no momento da apresentação dos itens do orçamento (clicando no mesmo passa para zero unidades), irão voltar para a separação.

Orçamentos com [ ***Tipo de Entrega***] =**Retira no Depósito** será impresso extrato dos itens ao finalizar a venda.

| O orçamento irá continuar aparecendo na tela de pré-venda até ser completamente vendido ou vencer sua validade.

| A validade dos orçamentos não vendidos é configurada no **Total Config **, em [***Outros***], [***Ambiente*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/dias.jpg)
