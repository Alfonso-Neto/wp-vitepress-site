---
title: Totali Order – Tipo de Pagamento DAV/Pré-Venda com Televendas
date: '2021-02-26'
description: Totali Order – Versão 6.1 | Tipo de Pagamento quando DAV/Pré-Venda
  com Televendas possibilitando a emissão e o faturamento da DAV pela rotina de separação
  do Totali Web.
categories:
- Totali Order
tags:
- DAV
- TiposPagamento
slug: totali-order-tipo-de-pagamento-dav-pre-venda-com-televendas
featured_image: ''
---

**Totali Order – Versão 6.1**| Tipo de Pagamento quando **DAV/Pré-Venda com Televendas** possibilitando a emissão e o faturamento da DAV pela rotina de separação do Totali Web.

# **Configuração**

## **Parâmetros Gerais**

Totali Commerce Web > Configurações > Parâmetros > Parâmetros Gerais

Marcar [**OBRIGA_TIPPGT_TELEVE –** ***Obrigatório informar o Tipo de Pagamento quando DAV/Pré-Venda com Televendas?*** ].

Ao marcar o parâmetro, o campo [ ***Tipo de Pagamento***] será habilitado na aba [***Parcelamento*** ].

![](/images/2021/02/param_Tipo_pagto_dav.png)

# **Utilização**

## **DAV/Pré-Venda**

Totali Order > Principal > DAV/ Pré-Venda

| Para que o campo [ ***Tipo de Pagamento***] seja mostrado é necessário que o campo [***Televendas*** ] esteja marcado.

![](/images/2021/02/Televendas_Tipo_pagto_dav.png)

Na aba [ ***Parcelamento*** ] tem-se:

**Tipo de Pagamento**: Boleto, Conta Corrente e Parcela em Aberto;

**Conta Corrente:**ao selecionar [***Tipo de Pagamento***] =**Conta Corrente**.

![](/images/2021/02/Televendas_Tipo_pagto_dav_parcelamento.png)

Ao ser realizado o processo de separação da DAV pelo Totali Web serão geradas a NF-e e as parcelas de acordo com o tipo de pagamento da DAV.

| Para uso do **Boleto,** o portador do plano deve gerar título.

| Para uso de **Parcela em Aberto**, o portador não pode gerar título.

| Para uso de **Conta Corrente**, o plano de pagamento deve usar conta corrente.
