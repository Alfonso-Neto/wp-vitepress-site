---
title: EME4 – Vendas – Pedidos Vendas – Liberar Pedidos Bloqueados
  – Somente Libera Alçada Saldo Disp. em Estoque (Cancelado)
date: '2019-09-23'
description: EME4 – Versão 04.05.00 | Liberação de pedidos bloqueados por usuário
  (e não por empresa).
categories:
- EME4
- EME4 Vendas
tags:
- Alçadas
- PedidosVendas
slug: vendas-pedidos-vendas-liberar-pedidos-bloqueados-somente-libera-alcada-saldo-disp-em-estoque-cancelado
featured_image: ''
---

**EME4 – Versão 04.05.00**| Liberação de **pedidos bloqueados** por usuário (e não por empresa).

| O parâmetro liberado [ ***Somente Libera Alçada Saldo Disp. em Estoque*** ] na versão 04.04.00 deixa de existir na versão 04.05.00.

Esta alteração visa uma **maior flexibilidade do processo** uma vez que a liberação de pedidos bloqueados passa a ser realizado por usuário e não mais por empresa.

# **Configuração**

## **Parâmetros do Usuário**

Elementos Fundamentais > Configurações Gerais > Parâmetros do Usuário

Nas abas [ ***Vendas***], [***Liberação Bloqueios*** ] tem-se:

**Somente Libera Alçada Saldo Disp. em Estoque:**ao marcar esse parâmetro, mesmo que o usuário esteja configurado na alçada de liberar bloqueio de produto sem estoque, este usuário somente poderá liberar o bloqueio nos itens selecionados em [***Lista de Almoxarifados P/ Não Bloquear*** ];

**Lista de Almoxarifados P/ Não Bloquear**: selecionar a lista de almoxarifado que o usuário tem permissão de liberar alçada [ ***Saldo Disponível Venda*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/ParamUsuario.png)

# **Utilização**

## **Liberar Pedidos Bloqueados**

Vendas > Pedidos Venda > Liberar Pedidos Bloqueados

No exemplo, abaixo, tem-se o almoxarifado não liberado para o usuário.

![](/images/2019/09/Bloqueio-1.png)

Sendo assim, ao clicar em [ ***Liberar Bloqueio*** ] será apresentada a mensagem:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/BloqueioMensagem.png)

![](/images/2021/09/LogoGesti.png) 2019077243
