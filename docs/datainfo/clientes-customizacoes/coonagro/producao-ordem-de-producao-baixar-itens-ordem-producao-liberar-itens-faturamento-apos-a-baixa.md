---
title: EME4 – Produção – Ordem de Produção – Baixar Itens Ordem
  Produção – Liberar Itens Faturamento após a Baixa
date: '2021-03-31'
description: EME4 – Versão 05.06.01 | Parâmetro que permite baixar a ordem de
  produção e, também, estornar a baixa, seja total ou parcial, e efetuar a liberação
  automática do faturamento, bem como o cancelamento, no caso de estorno da baixa.
categories:
- Coonagro
- EME4
- Produção
tags:
- OrdensProdução
- Produção
slug: producao-ordem-de-producao-baixar-itens-ordem-producao-liberar-itens-faturamento-apos-a-baixa
featured_image: ''
---

**EME4 – Versão 05.06.01**| Parâmetro que permite **baixar a ordem de produção** e, também, estornar a baixa, seja total ou parcial, e efetuar a liberação automática do faturamento, bem como o cancelamento, no caso de estorno da baixa.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção

Criar/editar tipo de documento ordem de produção.

Nas abas [ ***Integração Documento***], [***Estoque Produzido***] marcar [***Liberar Itens Faturamento Após a Baixa***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-1.png)

# **Utilização**

## **Registrar Pedidos Vendas**

Vendas > Pedidos Vendas > Registrar Pedidos Vendas

Incluir pedido de vendas.

![](/images/2021/03/Producao_LiberarItensBaixa-2-2.png)

![](/images/2021/03/Producao_LiberarItensBaixa-3-1.png)

## **Registrar Ordem Produção**

Produção > Ordem de Produção > Registrar Ordem Produção

Registrar ordem de produção.

![](/images/2021/03/Producao_LiberarItensBaixa-4-1.png)

## **Baixar e Estornar Itens da Ordem de Produção**

### **Baixar Itens Ordem Produção**

Produção > Ordem de Produção > Baixar Itens Ordem Produção

Quando o parâmetro [ ***Liberar Itens Faturamento Após a Baixa*** ] no tipo de documento da ordem de produção estiver marcado, o sistema irá atribuir de forma automática a liberação do faturamento deste item com a quantidade que estiver sendo baixada e o mesmo lote da baixa.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-5.png)

Ao efetuar a baixa parcial de itens da ordem de produção (através da inclusão da [ ***Ocorrência Baixa Produto***]), a situação da ordem de produção é alterada de** Em Aberto ** para** Atend. Parcial**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-6.png)

A situação do pedido de venda também é alterada de **Em Aberto** para **Atend. Parcial**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-8.png)

O registro do faturamento é incluído na tela **Gerar Faturamento Item Pedido Liberado**.(Vendas > Faturamento > Gerar Faturamento Item Pedido Liberado).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-7.png)

| Note que a pesquisa do faturamento pode ser feita por [ ***Pedido***] ou [***Ordem Produção*** ].

### **Estornar Baixa Itens Ordem Produção**

Produção > Ordem de Produção > Estornar Baixa Itens Ordem Produção

Ao efetuar o estorno da baixa parcial de itens da ordem de produção (através da inclusão da [ ***Ocorrência Estorno Itens Produto***]), a situação da ordem de produção é alterada de** Atend. Parcial ** para** Em Aberto**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-9.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-12.png)

A situação do pedido de venda também é alterada de **Atend. Parcial** para **Em Aberto**.

![](/images/2021/03/Producao_LiberarItensBaixa-11-1.png)

E o registro do faturamento é excluído da tela **Gerar Faturamento Item Pedido Liberado**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-10.png)

## **Baixar e Estornar Ordem de Produção**

### **Baixar Ordens de Produção**

Produção > Ordem de Produção > Baixar Ordens de Produção

Ao [ ***Baixar Ordens de Produção*** ] tem-se a atualização da situação do pedido de venda e ordem de produção, além da geração do faturamento.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-13.png)

A situação do pedido de venda é alterada de **Em Aberto** para **Fechado**.

![](/images/2021/03/Producao_LiberarItensBaixa-16-1.png)

E o registro do faturamento é incluído na tela **Gerar Faturamento Pedido Liberado**.

![](/images/2021/03/Producao_LiberarItensBaixa-14-1.png)

### **Estornar Baixa Ordem de Produção**

Produção > Ordem de Produção > Estornar Baixa Ordem de Produção

Ao [ ***Estornar Baixa Ordem Produção***] a situação da ordem de produção e do pedido de venda é alterada de** Fechado ** para** Em Aberto**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/03/Producao_LiberarItensBaixa-15.png)

E o registro do faturamento é excluído da tela **Gerar Faturamento Pedido Liberado**.

![](/images/2021/03/Logo_Gest_2.png) 2020112929
