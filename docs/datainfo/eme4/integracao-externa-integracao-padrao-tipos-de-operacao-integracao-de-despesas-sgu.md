---
title: EME4 – Integração Externa – Integração Padrão – Tipos de Operação
  – Integração de Despesas SGU
date: '2021-08-20'
description: EME4 – Versão 05.09.00 | Integração de Despesas SGU com alteração
  de tipos de documentos conforme situações específicas de valor de saldo e tipos
  de pagamento.
categories:
- EME4
- Integração Externa
tags:
- Despesas
- SGU
- TiposOperação
slug: integracao-externa-integracao-padrao-tipos-de-operacao-integracao-de-despesas-sgu
featured_image: ''
---

**EME4 – Versão 05.09.00**| Integração de **Despesas SGU** com alteração de tipos de documentos conforme situações específicas de valor de saldo e tipos de pagamento.

# **Configuração**

## **Tipos de Operação**

Integração Externa > Integração Padrão > Tipos de Operação

Na integração de Despesas SGU são utilizados dois tipos de documento:

- **DFS003 – Despesas Fiscais** (Tipo de Operação = 2) para todas as despesas e;

- **DFS009– Despesas sem Valor)** (Tipo de Operação = 7) para despesas sem valor, porém com impostos (que geram despesas públicas).

![](/images/2021/08/TiposOperacao1.png)

No tipo de documento **DFS003 – Despesas Fiscais** caso [***Valor Saldo***] =**“zero”**e um dos campos de impostos venha preenchido, o sistema efetuará a troca do tipo de documento para** DFS009 – Despesas sem Valor.**

Na importação, caso [ ***Tipo de Pagamento***] =**18**–**Pagamento de Comissão por Vida **, o sistema utilizará o [***Tipo de Operação***] =**18 (Comissão por Venda).**

![](/images/2021/08/TiposOperacao2.png)

| A **troca de tipo documento não implica em alterações na parte adicional do documento**, ou seja, os valores oriundos da integração de despesas são mantidos.

## **Mapeamento Contas Financeiras Despesas**

Integração Externa > Integração Banco de Dados SGU > Mapeamento Contas Financeiras Despesas

Na aba [ ***Configurações***] tem-se  [***Tipo Despesa***] =**18 – Pagamentos de Comissão por Vida**.

![](/images/2021/08/TiposOperacao3.png)

Tem-se também [ ***Tipo Prestador***] =**9 – COOPERATIVA **,** 13 – ATEND. DOMICILIAR **e** 14 – OPCIONAL 1 ** à**20 – OPCIONAL 7**.

| **Opcionais** disponíveis caso haja a necessidade de operadores além daqueles já definidos e constantes na lista.

![](/images/2021/08/TiposOperacao4.png)

![](/images/2021/03/Logo_Gest_2.png) 2021064683 | 2021083493
