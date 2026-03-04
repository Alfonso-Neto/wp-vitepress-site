---
title: EME4 – Vendas – Faturamento – Gerar Faturamento Direto do
  Pedido – Dividir o Faturamento de Produtos e Serviços
date: '2021-02-23'
description: EME4 – Versão 05.06.00 | Faturamento direto do pedido com geração
  de duas notas fiscais de vendas, uma para produtos e outra para serviços conforme
  configurações do tipo de documento.
categories:
- EME4
- EME4 Vendas
tags:
- Faturamento
- NotasFiscaisVendas
slug: vendas-faturamento-gerar-faturamento-direto-do-pedido-dividir-o-faturamento-de-produtos-e-servicos
featured_image: ''
---

**EME4 – Versão 05.06.00**| Faturamento direto do pedido com **geração de duas notas fiscais de vendas**, uma para produtos e outra para serviços conforme configurações do tipo de documento.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas

Criar/editar um tipo de documento pedido de vendas.

Nas abas [ ***Partes Documento***], [***Geral***], [***Divisão do Faturamento***] marcar [***Dividir o Faturamento de Produtos e Serviço***], selecionar [***Serviço do Faturamento***] e [***Filial Destino Serviço***], informar [***% Proporcional p/ Serviço***] e selecionar [***Tipo Doc. Nota Serviço Faturamento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/DividirFaturamento-1.png)

Conforme o exemplo (imagem acima), o faturamento dos Pedidos de Vendas será **dividido em duas Notas Fiscais: Produtos e Serviços**. Os serviços do faturamento serão listados conforme a família, o valor será atribuído na filial de destino, conforme o percentual informado e o tipo de documento de nota de serviço.

Em [ ***Serviço do Faturamento***] são listados somente serviços com papel** Vendas** marcado.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/DividirFaturamento-2.png)

Exemplo:

![](/images/2021/02/DividirFaturamento-3-1.png)

Em [ ***Tipo Doc. Nota Serviço Faturamento***] são listados somente tipos de documentos de notas fiscais de venda com parte documento** Item Serviço** marcada.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/DividirFaturamento-7.png)

Exemplo:

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/DividirFaturamento-5.png)

# **Utilização**

## **Gerar Faturamento Direto do Pedido**

Vendas > Faturamento > Gerar Faturamento Direto do Pedido

Selecionar [ ***Tipo de Documento***] que irá gerar a Nota Fiscal de Venda de Produtos, marcar o pedido de venda e clicar em [***Gerar Nota Fiscal*** ].

| O pedido de venda marcado deve ter [ ***Tipo Docto*** ] (no caso PdV001) configurado para dividir o faturamento de produtos e serviços.

![](/images/2021/02/DividirFaturamento-8-1.png)

## **Registrar Notas Fiscais**

Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais

Ao gerar a nota fiscal com tipo de documento configurado para dividir o faturamento de produtos e serviços são criados registros de notas fiscais de vendas para produto com [ ***Digitação***] =**Digitado** e para serviço com [***Digitação***] =**Rascunho** (caso tenha sido configurado desta forma no Tipo de Documento).

![](/images/2021/02/DividirFaturamento-9-1.png)

Note que, conforme [ ***% Proporcional p/ Serviço*** ] configurado no Tipo de Documento, o valor de cada item da nota fiscal de vendas de serviços é 30% do valor de cada item da nota fiscal de vendas de produtos.

![](/images/2021/02/DividirFaturamento-10-1.png)

![](/images/2021/02/DividirFaturamento-11-1.png)

**Exemplos**:

Produto 71299
Valor Unitário (Pedido) = 328,97
Valor Unitário (NF Produto) =  328,97 x 0,70 = 230,27
Valor Unitário (NF Serviço) =  (328,97 + 23,03) x 0,30 => 352,00 x 0,30 = 105,60

* Valor IPI
* % Proporcional p/ Serviço = 30 (conforme definido no Tipo de Documento)

Produto 71303
Valor Unitário (Pedido) = 252,05 (já com desconto d3 50%)
Valor Unitário (NF Produto) =  252,05 x 0,70 = 176,43
Valor Unitário (NF Serviço) =  (252,05 + 55,45) x 0,30 => 307,50 x 0,30 = 92,25

* Valor IPI
* % Proporcional p/ Serviço = 30 (conforme definido no Tipo de Documento)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/DividirFaturamento-12.png)

| Se ambos os tipos de documentos estiverem com [ ***Digitação***] =**Confirmado,** será adicionado o número da Nota Fiscal de Produto nas abas [***Outros Dados***], [***Informações Complementares*** ] da Nota Fiscal de Serviço.

![](/images/2021/03/Logo_Gest_2.png) 2020063284
