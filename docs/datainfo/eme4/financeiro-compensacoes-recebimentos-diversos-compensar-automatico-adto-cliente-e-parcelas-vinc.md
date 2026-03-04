---
title: EME4 – Financeiro – Compensações – Recebimentos Diversos
  – Compensar Automático Adto Cliente e Parcelas Vinc.
date: '2020-07-21'
description: EME4 – Versão 05.03.00 | Opção [ Compensar Automático Adto Cliente
  e Parcelas Vinc. ] permite que, no momento do recebimento de adiantamento do cliente,
  seja feita compensação de forma automática de Parcela CRE.
categories:
- EME4
- EME4 Financeiro
tags:
- Compensações
slug: financeiro-compensacoes-recebimentos-diversos-compensar-automatico-adto-cliente-e-parcelas-vinc
featured_image: ''
---

**EME4 – Versão 05.03.00**| Opção [***Compensar Automático Adto Cliente e Parcelas Vinc.***] permite que, no momento do recebimento de adiantamento do cliente, seja feita compensação de forma automática de Parcela CRE.

**REGRAS PARA COMPENSAÇÃO**
**1.** Cliente do Adiantamento deve ser igual ao cliente da parcela CRE aberta;
**2.** Valor do recebimento deve ser igual ao valor da parcela CRE aberta;
**3.** Número do documento do recebimento deve ser igual ao número do documento que originou a parcela CRE (não pode ser o Número Documento Digitado);
**4.** Caso o documento de venda que originou a parcela,  possuir mais de uma parcela CRE em aberto seguirá a regra do FIFO (First In First Out).

# **Configuração**

## **Recebimentos Diversos**

Elementos Fundamentais > Tipos de documento> Operações Tesouraria > Recebimentos Diversos

Nas abas [ ***Integração Documento***], [***Tesouraria***] marcar a opção [***Compensar Automático Adto Cliente e Parcelas Vinc.*** ].

Ao registrar um adiantamento de cliente, onde o cliente possui parcela CRE, e que atende as regras descritas acima, será gerado de forma automática a compensação de Adiantamento X CRE.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/IntegraDoctoAdiantamento.png)

![](/images/2021/03/Logo_Gest_2.png) 2020031584
