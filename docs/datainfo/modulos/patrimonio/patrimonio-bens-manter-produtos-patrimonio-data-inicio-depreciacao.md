---
title: EME4 – Patrimônio – Bens – Manter Produtos Patrimônio –
  Data Início Depreciação
date: '2021-03-03'
description: Depreciação do bem patrimonial com data de início da depreciação baseada
  na data de entrada ou data de emissão da Nota Fiscal de Compra.
categories:
- EME4
- Patrimônio
tags:
- Depreciações
slug: patrimonio-bens-manter-produtos-patrimonio-data-inicio-depreciacao
featured_image: ''
---

**Depreciação do bem patrimonial** com data de início da depreciação baseada na data de entrada ou data de emissão da Nota Fiscal de Compra.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais

Nas abas [ ***Integração Documento***], [***Patrimônio***] selecionar [***Data Início Depreciação***] (Data Emissão Documento, Data Entrada Documento, Data Entrada Início Prox. Mês, Data Emissão Início Prox. Mês) e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/DataInicioDepreciacao-2.png)

# **Utilização**

## **Gerar Integração por Documento**

Elementos Fundamentais > Integração/Manutenção Documentos > Gerar Integração por Documento

Informar [ ***Período***], [***Forma Integração***] e [***Situação*** ].

Em [ ***Integrações***], marcar [***Compras***] e [***Patrimônio*** ].

Em [ ***Filtrar Tipos de Documento***], marcar [***Compras***] e [***Patrimônio*** ].

Clicar em [ ***Filtrar Documentos*** ].

Selecionar os documentos e clicar em [ ***Gerar Integração*** ].

![](/images/2021/03/DataInicioDepreciacao_1_-1.png)

## **Registro de Nota Fiscal**

Compras > Nota Fiscal > Registro de Nota Fiscal

Ao editar a Nota Fiscal de Compras é possível visualizar o item de produto do documento (760004141).

![](/images/2021/03/DataInicioDepreciacao-6-2.png)

## **Manter Produtos Patrimônio**

Patrimônio > Bens > Manter Produtos Patrimônio

### **Exemplo 1 – Data Emissão Início Prox. Mês**

Uma vez que a integração tenha sido gerada a partir do tipo de documento **NFComAtivo** com [***Data Início Depreciação***] =***Data Emissão Início Prox. Mês*** é possível consultar o bem patrimonial.

Nas abas [ ***Depreciação***], [***Geral***], [***Depreciação Fiscal/Depreciação Contábil*** ] do produto 760004141:

Data Início Depreciação = Data Emissão Início Prox. Mês (1o dia do mês subsequente ao mês da data de emissão)

Data Emissão**:** 15/12/2020

Data Entrada: 15/01/2021

**Data Início Depreciação = Data Emissão Início Prox. Mês = 01/01/2021**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/DataInicioDepreciacao-3.png)

### **Exemplo 2 – Data Entrada Início Prox. Mês**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/DataInicioDepreciacao-4.png)

Uma vez que a integração tenha sido gerada a partir do tipo de documento **NFComAtivo** com [***Data Início Depreciação***] =***Data Entrada Início Prox. Mês*** é possível consultar o bem patrimonial.

Nas abas [ ***Depreciação***], [***Geral***], [***Depreciação Fiscal/Depreciação Contábil*** ] do produto 760004141:

Data Início Depreciação = Data Entrada Início Prox. Mês (1o dia do mês subsequente ao mês da data de entrada)

Data Emissão: 15/12/2020

Data Entrada: 15/01/2021

**Data Início Depreciação = Data Entrada Início Prox. Mês = 01/02/2021**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/DataInicioDepreciacao-5.png)

![](/images/2021/03/Logo_Gest_2.png) 2021016369
