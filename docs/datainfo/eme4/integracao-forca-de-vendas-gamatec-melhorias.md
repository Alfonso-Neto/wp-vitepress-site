---
title: EME4 – Vendas – Pedidos Vendas – Registrar Pedidos Vendas
  – Integração Força de Vendas Gamatec – Melhorias
date: '2020-12-14'
description: EME4 – Versão 05.05.00 | Melhorias na integração do EME4 e Força
  de Vendas Gamatec.
categories:
- EME4
tags:
- Gamatec
- Integrações
slug: integracao-forca-de-vendas-gamatec-melhorias
featured_image: ''
---

**EME4 – Versão 05.05.00**| Melhorias na **integração** do EME4 e Força de Vendas Gamatec.

# **Utilização**

## **Registrar Pedidos Vendas**

### **View Locais de Entrega**

Criação de view para que o Gamatec consulte os endereços de entrega do cliente do EME4.

### **Valores de Frete**

Adicionadas duas colunas na integração para recebimento dos valores de [ ***Perc. Frete***] e [***Frete*** ] .

Para receber esta informação foram criados os campos [ ***ValFrete***] e [***PercFrete***] na tabela**[ *GAMA_PEDIDO*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/frete.png)

### **Transportadora de Redespacho**

Disponibilizado campo [ ***TipoFreteRedespacho***] na tabela  [***GAMA_PEDIDO*** ] para que a transportadora de redespacho seja enviada ao EME4.

Lista de valores:
   A = Por Conta de Terceiros;
   F = Por Conta do Emitente;
   T = Por Conta do Destinatário;
   B = Sem Frete.

| Enviar apenas a **chave** (ex.: “T”) para que o sistema considere “Por Conta do Destinatário”.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/tipoFrete.png)

![](/images/2021/03/Logo_Gest_2.png) 2020067608
