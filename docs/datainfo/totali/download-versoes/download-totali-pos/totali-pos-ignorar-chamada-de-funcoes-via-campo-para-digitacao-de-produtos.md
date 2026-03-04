---
title: Totali PoS – Ignorar Chamada de Funções Via Campo para Digitação de Produtos
date: '2022-09-01'
description: Clientes que usam referência de produtos com três dígitos podem ter conflito
  com códigos do menu [Funções] do Totali PoS. Para evitar essa situação, foi criado
  um parâmetro que, quando habilitado, ignora os valores do menu e busca como referência
  de produto. Ex. Ao digitar “200” no Totali PoS, chama a tela de login.
  Com … Ler mais
categories:
- Totali
- Totali PoS
tags:
- Ignorar menu funções PoS
slug: totali-pos-ignorar-chamada-de-funcoes-via-campo-para-digitacao-de-produtos
featured_image: ''
---

Clientes que usam referência de produtos com três dígitos podem ter conflito com códigos do menu [Funções] do Totali PoS. Para evitar essa situação, foi criado um parâmetro que, quando habilitado, ignora os valores do menu e busca como referência de produto.

Ex. Ao digitar “200” no Totali PoS, chama a tela de login. Com parâmetro ativo, vai considerar como uma referência de produto e o acesso às funções será possível somente via clique utilizando o mouse ou através das teclas “F”, selecionando a função via setas do teclado e pressionando [Enter].

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro [**IGNORAMENUFUNCOES’ Ignorar chamada de funções via campo para digitação de produtos no PoS? ‘**] que pode ser “Geral” (todas as filiais) ou ativar para uma filial específica.

**Importante**: Uma vez ativado o parâmetro por filial, deve ser mantido ativado sempre. Se for desativado, o Totali PoS não considerará a definição “Geral” para essa filial.

![](/images/2022/09/Ignora-menu-funcoes-geral.png)

![](/images/2022/09/Ignora-menu-funcoes-filial.png)

# **Utilização**

## Totali PoS

Com o parâmetro ativo, havendo um produto cuja referência esteja entre as funções do Totali PoS, o mesmo será ignorado, fazendo a busca como um produto ativo. No exemplo abaixo, foi utilizado um produto, no qual foi cadastrado o número “200” como referência.

![](/images/2022/09/Produto-teste-Menu-200.png)

![](/images/2021/09/LogoGesti.png) [2022075061](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022075061)
