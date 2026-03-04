---
title: EME4 – Financeiro – Compensações – Devoluções de Vendas –
  Compensar Automático Parcelas Vinculadas
date: '2020-07-21'
description: EME4 – Versão 05.03.00 | Opção [ Compensar Automático Parcelas
  Vinculadas ] permite que, no momento da devolução de venda, seja feita compensação
  de forma automática de uma Parcela CPA X Parcela CRE.
categories:
- EME4
- EME4 Financeiro
tags:
- Compensações
slug: financeiro-compensacoes-devolucoes-de-vendas-compensar-automatico-parcelas-vinculadas
featured_image: ''
---

**EME4 – Versão 05.03.00**| Opção [***Compensar Automático Parcelas Vinculadas***] permite que, no momento da devolução de venda, seja feita compensação de forma automática de uma Parcela CPA X Parcela CRE.

**REGRAS PARA COMPENSAÇÃO**
**1.** Cliente da devolução deve ser igual ao cliente da parcela CRE aberta;
**2.** Número do documento da devolução deve ser igual ao número do documento que originou a parcela CRE ou precisa estar vinculado à Nota Fiscal de Venda que se deseja baixar a parcela;
**3.** Caso o documento de venda possuir mais de uma parcela CRE em aberta seguirá a regra do FIFO (First In First Out);
**4.** Não se aplica às parcelas abertas originadas de cupom Fiscal.

# **Configuração**

## **Devoluções de Venda**

Elementos Fundamentais > Tipos de documento > Vendas > Devoluções de Venda

Nas abas [ ***Integração Documento***], [***Contas a Pagar***] marcar a opção [***Compensar Automático Parcelas Vinculadas***].

Ao registrar uma devolução de venda, onde o cliente possui a Parcela CRE e que atende as regras descritas acima, será gerada de forma automática a compensação de Contas a Pagar X Contas a Receber.

| O parâmetro [ ***Gerar Crédito como Adiantamento*** ] não deve estar marcado.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NFDevCompesscao.png)

![](/images/2021/03/Logo_Gest_2.png) 2020031584
