---
title: EME4 – Vendas – Cotações/Pedidos Vendas – Registrar Pedidos
  Vendas – Utiliza % Mínimo M. Lucro por Item
date: '2020-10-28'
description: EME4 – Versão 05.05.00 | Faixas de margem de lucro, com valores
  mínimo, máximo e cores, podem ser configuradas por famílias de produtos.
categories:
- Disapar/Pan Distrib.
- EME4
- EME4 Vendas
tags:
- Margem
- PedidosVendas
slug: vendas-cotacoes-pedidos-vendas-registrar-pedidos-vendas-utiliza-minimo-m-lucro-por-item
featured_image: ''
---

**EME4 – Versão 05.05.00**| Faixas de margem de lucro, com **valores mínimo, máximo e cores**, podem ser configuradas por famílias de produtos.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Vendas > Cotações/Pedidos Vendas

Ao criar/editar um tipo de documento de cotação/pedido de venda, nas abas [ ***Geral***], [***Geral***], marcar [***Utiliza % Mínimo M. Lucro por Item*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_1.png)

Verificar, também, se nas abas [ ***Item Produto***], [***Geral***], a opção [***Calcular Margem Lucro*** ] está marcada.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_2.png)

| É importante lembrar que as faixas de margens de lucro podem ser configuradas por [ ***Tipo de Documento***] (conforme abaixo). Neste caso, nos pedidos/cotações  serão consideradas as faixas conforme o tipo de documento,**independente do item do produto**.

A opção [ ***Utiliza % Mínimo M. Lucro por Item***] torna as faixas de margens de lucro mais específicas, uma vez que as configurações são feitas nas** famílias de produtos**.

Caso as faixas sejam configuradas nos **Tipos de Documentos** e também em **Famílias Produtos**, ao registrar um pedido/cotação de vendas, o sistema considerará as faixas constantes nas famílias de produtos.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_14.png)

## **Famílias Produtos**

Elementos Fundamentais > Produtos > Famílias Produtos

Ao criar/editar uma família de produtos, clicar na aba [ ***Faixas Margem de Lucro***] e informar [***Margem Mínima***], [***Margem Máxima***] e [***Semáforo*** ].

Exemplo:

Na cotação/pedido de venda, o item **52800 – APARELHO DE SOLDA** será mostrado em vermelho se a margem de lucro for de 10 a 30%, amarelo para 30,01 a 50% e verde para 50,01 a 100%.

![](/images/2020/10/MargemLucro_3-1.png)

| É importante cadastrar as faixas de forma que as **margens mínima e máxima não se repitam/sobreponham** e, assim, as cores sejam atribuídas corretamente aos itens de produtos nas cotações/pedidos de vendas.

# **Utilização**

## **Registrar Pedidos Vendas**

Vendas > Cotações/Pedidos Vendas > Registrar Pedidos Vendas

| Recurso disponível, também, para **Cotações de Vendas**.

Ao efetuar uma cotação/pedido de venda com [ ***Tipo de Documento***] e [***Item de Produto*** ] configurados para utilizar faixas de lucro, a linha do grid será mostrada  em diferentes cores conforme faixas de margem de lucro.

**Exemplo1:**

% Margem Lucro = 90,2272 (50,01 a 100,00 = verde)

![](/images/2020/10/MargemLucro_5-1.png)

% Margem Lucro = 26,8182 (10,00 a 30,00 = vermelho)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_6.png)

% Margem Lucro = 33,1591 (30,01 a 50,00 = amarelo)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_7.png)

% Margem Lucro = 7,7954 (margem de lucro não contemplada nas faixas configuradas = preto)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_4.png)

**Exemplo2.**

Três primeiros itens de produtos com diferentes % de descontos que, por consequência, implicam em diferentes % de margem de lucro

% Margem Lucro = 19,3966 (10,00 a 30,00 = vermelho)
% Margem Lucro = 49,2457 (30,01 a 50,00 = amarelo)
% Margem Lucro = 79,0948 (50,01 a 100,00 = verde)
% Margem Lucro = 271,5612 (produto não possui faixas configuradas = preto)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_9-1.png)

## **Replicar Faixa Margem de Lucro**

Ações > Replicar Faixa Margem de Lucro

Esta opção **agiliza as configurações de faixas de margens de lucro** uma vez que permite aplicá-las a todos os produtos pertencente a [***Família Grupo*** ] selecionada.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_8.png)

Exemplo:

Selecionar [ ***Família Grupo*** ].

| É importante que a [ ***Família Grupo*** ] esteja diretamente vinculada ao produto que se deseja aplicar a faixa de margem de lucro. No exemplo abaixo tem-se as famílias G43, G4301 e G4302. Pode-se, então, configurar faixas para G4301 e G4302.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_10.png)

Informar [ ***Margem Mínima***], [***Margem Máxima***] e [***Semáforo*** ].

No exemplo abaixo, ao clicar em [ ***Aplicar***], as faixas de margem de lucro serão aplicadas a todos os produtos da [***Família Grupo***] =**MAQUINAS LAVAR (M=39)**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/10/MargemLucro_12.png)

Exemplo:

Ao cadastrar um pedido de venda do item **LAVADORA ALTA PRESSAO **, pertencente à família** MAQUINAS LAVAR (M=39)**, tem-se:

% Margem Lucro = 94,6000 (margem de lucro entre 60,01 a 100,00 = verde)

![](/images/2020/10/MargemLucro_13-1.png)

![](/images/2021/09/LogoGesti.png) 2020083768
