---
title: EME4 – Financeiro – Compensações – Compensar Adiant. Clientes
  x Receber – Atribuir Difer. Valor do Adto em Desconto Parcela
date: '2020-09-28'
description: EME4 – Versão 05.04.00 | Parâmetro possibilita aplicar desconto
  da parcela CRE no momento da compensação. No caso da parcela CRE ser maior que o
  adiantamento, o sistema irá baixar a parcela inteira, onde o valor da diferença
  entre os dois será aplicado o desconto.
categories:
- EME4
- EME4 Financeiro
tags:
- Compensações
- Descontos
slug: financeiro-compensacoes-compensar-adiant-clientes-x-receber-atribuir-difer-valor-do-adto-em-desconto-parcela
featured_image: ''
---

**EME4 – Versão 05.04.00**| Parâmetro possibilita **aplicar desconto da parcela CRE no momento da compensação**. No caso da parcela CRE ser maior que o adiantamento, o sistema irá baixar a parcela inteira, onde o valor da diferença entre os dois será aplicado o desconto.

# **Configuração**

## **Compensação Adiantamento Cliente**

Elementos Fundamentais > Tipos de Documento > Operações Tesouraria > Compensação Adiantamento Cliente

Na aba [ ***Partes Documento > Operações Financeira***] marcar o parâmetro [***Atribuir Difer. Valor do Adto em Desconto Parcela*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/Tipo_Documento_Compe_Adto_cliente.png)

# **Utilização**

## **Compensar Adiant. Clientes x Receber**

Financeiro > Compensações > Compensar Adiant. Clientes x Receber

Ao utilizar a opção de compensação automática onde o valor da parcela for maior que o valor do adiantamento, o valor da diferença será lançado como desconto.

| É necessário que o tipo de documento esteja configurado em Parâmetros Filiais > Financeiro > Adiantamento de Cliente, campo [ ***Tip. Doc. Compensação*** ].

No exemplo, abaixo, é efetuada a baixa de um adiantamento de R$ 558,00 com a parcela CRE de R$ 604,80.

![](/images/2020/09/Compesacao_Adto_cliente_desconto-1.png)

Após a compensação automática, o valor de R$ 46,80 será aplicado como desconto concedido.

![](/images/2020/09/Compesacao_Adto_cliente_desconto_detalhe-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020086936
