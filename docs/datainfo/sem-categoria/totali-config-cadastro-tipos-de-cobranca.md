---
title: Totali Config – Cadastro Tipos de Cobrança
date: '2019-08-06'
description: Totali Config | Cadastro de tipos de cobranças para que as parcelas geradas
  no frente de caixa sejam importadas no EME4.
categories:
- Sem categoria
tags:
- TiposCobrança
slug: totali-config-cadastro-tipos-de-cobranca
featured_image: ''
---

**Totali Config**| Cadastro de **tipos de cobranças** para que as parcelas geradas no frente de caixa sejam importadas no EME4.

# **Utilização**

## **Tipos de Cobrança – EME4**

Elementos Fundamentais > Financeiro > Tipos de Cobrança

Verificar os tipos de cobranças utilizados no EME4 (ex.: Carteira, Boleto etc).

O tipo de cobrança é vinculado através do campo [ ***Código*** ] do EME4 e descrição no Totali.

No exemplo, abaixo, o [ ***Código Tipo Cobrança***] =**CARTEIRA.**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/TpCobrancaEme4.png)

No Totali, vendas onde o recebimento ocorre no caixa (ex. à vista), o tipo de cobrança é [ ***Recebe no Caixa*** ]. Trata-se de um tipo de cobrança interno.

Caso esse tipo de venda seja importado é necessário cadastrar no EME4 com o código [ ***-1*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/TpCobrancaEme4Avista.png)

## **Tipos de Cobrança – Totali Config**

Executar o **Totali Config**[***TTConfig.exe*** ].

Em [ ***Venda***], [***Cobrança*** ] adicionar um novo registro.

Informar [ **Descrição**] = [***Código Tipo Cobrança no EME4***].

No exemplo, abaixo, [ ***Descrição***] =***CARTEIRA***.

Informar [ ***Extenso***] = 1 e [***Nível de Tela***] =**1 – Primeiro**.

| Não informar [ ***Carteira Padrão***] e não marcar [***Gera Títulos Bancários*** ], pois o controle de emissão de envio da cobrança bancária será feito pelo EME4

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/TpCobrancaTotall.png)
