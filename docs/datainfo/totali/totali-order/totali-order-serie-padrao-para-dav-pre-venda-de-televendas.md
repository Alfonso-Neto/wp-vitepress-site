---
title: Totali Order – Série Padrão para DAV/Pré-Venda de Televendas
date: '2021-06-23'
description: Totali Order – Versão 6.1A r01 | Possibilidade de registrar pedidos
  de vendas com série padrão.
categories:
- Totali Order
tags:
- NotasFiscaisVendas
- Orçamentos
- Pré-Venda
- Séries
slug: totali-order-serie-padrao-para-dav-pre-venda-de-televendas
featured_image: ''
---

**Totali Order – Versão 6.1A r01**| Possibilidade de registrar pedidos de vendas com **série padrão**.

# **Configuração**

## **Parâmetros Gerais**

Totali Commerce WEB > Configurações > Parâmetros > Parâmetros Gerais

Informar a série padrão para faturamento de DAV.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/SERIE_TELEVENDAS.png)

# **Utilização**

## **DAV/Pré-Venda**

TTOrder > Principal > DAV/Pré-Venda

Na aba [ ***Geral***], o campo [***Série***] virá preenchido com a série configurada no parâmetro [***Série padrão para DAV/Pré-Venda de Televendas?*** ] podendo-se alterá-lo, caso necessário.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/orcamento.png)

| Para que o pedido possa ser faturado pelo Totali Web é necessário que a **DAV** possua os dados de pagamento informando. Clique [aqui](https://docs.eme4.inf.br/totali-order-tipo-de-pagamento-na-dav/) para mais informações.

## **Controle de Orçamentos**

Totali Commerce WEB > DAV/Pré-Venda > Controle de Orçamentos

Faturamento feito direto no balcão da loja, sem necessidade de separação.

| Para que o pedido possa ser faturado sem a separação é necessário que em TTConfig> Ambiente> NF emitidas > Diversos, o parâmetro [ ***Utiliza separação para entrega?*** ] esteja desmarcado. Caso contrário o processo de separação deve ser feito antes da emissão da NF.

Selecionar o botão de gerar Nota, destacado na imagem abaixo.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/FATURAMENTO.png)

| Caso o botão [ ***Gerar Nota*** ] não esteja disponível é porque não foram  informados os dados de pagamento do pedido.

Ao gerar a Nota Fiscal, o sistema seguirá para a próxima tela, onde devem ser informados os dados do frete.

Ao confirmar o registro, a Nota Fiscal será, então, efetivamente gerada.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/FATURAMENTO1.png)
