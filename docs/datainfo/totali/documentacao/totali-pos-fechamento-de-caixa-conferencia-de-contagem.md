---
title: Totali PoS – Fechamento de Caixa – Conferência de Contagem
date: '2020-08-14'
description: Totali PoS | Gravação da contagem do Totali PoS na retaguarda para consulta
  posterior.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- FechamentoCaixa
slug: totali-pos-fechamento-de-caixa-conferencia-de-contagem
featured_image: ''
---

**Totali PoS**| Gravação da **contagem do Totali PoS** na retaguarda para consulta posterior.

# **Utilização**

## **Fechamento de Caixa**

Ao cadastrar um usuário de caixa no Totali Backoffice, considere as permissões abaixo, as quais terão influência direta nas telas de fechamento de caixa do PoS.

- **0182 – Ignora contagem de “Outros”**. Se marcada, os valores relativos às vendas com cartão de crédito/débito e cheques não virão previamente preenchidas, devendo o operador digitar os valores manualmente na tela [Contagem de meios].
- **0099 – Vê valores do caixa**. Se marcada, o operador verá, no fechamento de caixa, todos os valores movimentados em todos os meios de pagamento na tela [Contagem de meios].

No momento do fechamento de caixa do Totali PoS, informar a quantidade  de cédulas de dinheiro disponível no caixa.

Exemplo: 50 moedas de R$0,01.

Ao final dessa contagem o sistema fará a soma dos valores.

[![](/images/2020/08/contagem.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/08/contagem.png)

Informar os valores recebidos (exceto em dinheiro), por exemplo, cartões, cheques etc.

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/contagem2.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/08/contagem2.png)

## **Relatório de Fechamento de Caixa**

Após a confirmação dos valores, será impresso o relatório de fechamento de caixa com todas as informações das operações realizadas.

![](/images/2020/08/Fechamento-de-Caixa.png)

- **Movimentação**: Lista as operações realizadas e seus valores.
- **Contagem por Meio de Pagamento**: Individualiza os valores para conferência.
- **Sangrias e Reforços**: Lista todas as operações dessa natureza.
- **Contagem de Cédulas**: Quando informada, permite uma conferência mais apurada do fechamento.
- **Atividades por Hora**: Detalhamento das operações com registro da quantidade por hora.
- **Transações Pendentes**: Caso haja, serão listadas fazendo a somatória individual das operações por meio de pagamento. Exemplo: Se uma devolução de venda ficou pendente de transmissão e o vale-compra foi utilizado mesmo assim, serão computadas duas operações. Uma operação que gerou o vale-compra e outra operação de uso do mesmo.
- **Resumo**: Visão geral das operações do dia.

## **Consulta Fechamento**

Principal > Tesouraria > Caixa > Consulta Fechamento

Na aba [ ***Contagem*** ] é possível consultar os valores no momento de fechamento de caixa.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/backoffice.png)
