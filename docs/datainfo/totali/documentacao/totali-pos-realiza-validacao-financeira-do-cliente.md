---
title: Totali PoS – Realiza Validação Financeira do Cliente
date: '2020-07-01'
description: Totali PoS – Versão 15.oJ | Visualização de dados financeiros do
  cliente a fim de facilitar a avaliação de crédito.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Créditos
slug: totali-pos-realiza-validacao-financeira-do-cliente
featured_image: ''
---

**Totali PoS – Versão 15.oJ**| Visualização de **dados financeiros do cliente** a fim de facilitar a avaliação de crédito.

| Totali Commerce – Versão 6.0 (ou superior)

# **Configuração**

## **Commerce Web – Parâmetros Gerais**

Configurações > Parâmetros > Parâmetros Gerais

Para que os dados sejam apresentados na ela é necessário aplicar o parâmetro [ ***VALIDA_FINANCEIRO*Realiza validação financeira ao selecionar cliente na venda no Totali POS e Totali Order Web** ].

# **Utilização**

## **Totali PoS – Crédito**

F11 – Cliente > Escolha o cliente > F4 – Crédito

Ao selecionar o cliente na operação de NFe/CFe, existe a possibilidade de abrir a tela [ ***Solicitação de Crédito*** ] para análise de dados antes de iniciar a operação de venda.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/limites.gif)

**Limite atual:** valor do limite aplicado no cadastro do parceiro;

**Limite utilizado:** valor utilizado do limite definido no cadastro;

**Limite disponível:** quantidade restante do limite de crédito;

**Limite até:** data de validade do limite de crédito;

**Dívidas em aberto:** valor total (em aberto) da dívida do cliente.

| **Autorizações** serão solicitadas nas seguintes situações:

**1.** Quando houver parcela em aberto;

**2.** Quando o cliente não possuir limite disponível e;

**3.** Quando a análise estiver expirada.

Ao selecionar um cliente, se o parâmetro **VALIDAR_FINANCEIRO** estiver ativo, solicitará autorização nas três situações.

O usuário deve possuir a autorização **31 – Liberar Crédito na Venda**.
