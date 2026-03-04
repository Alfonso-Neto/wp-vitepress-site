---
title: Totali Commerce Web – Calcular IR para Filiais com Regime Tributário
  Simples
date: '2023-01-31'
description: Totali Commerce Web – Versão 6.1G r01 Para uso em clientes que
  possuam filiais com regimes tributários diferentes, podendo ser Normal ou Simples.
categories:
- Sem categoria
tags: []
slug: totali-commerce-web-calcular-ir-para-filiais-com-regime-tributario-simples
featured_image: ''
---

**Totali Commerce Web – Versão 6.1G r01**

Para uso em clientes que possuam filiais com regimes tributários diferentes, podendo ser Normal ou Simples.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Habilitar o parâmetro **[‘CALC_IR_FILSIMPLES’, ‘Calcular imposto de renda para filiais com regime tributário simples?**], para que o cálculo do imposto de Renda considere também, as filiais cadastradas com regime tributário definido como “Simples”. Com parâmetro desativado, somente filiais cadastradas com regime tributário “Normal” serão consideradas.

![](/images/2023/01/Parametro-Considera-Simples.png)

## Totali Config

Há três configurações de Imposto de renda possíveis, as quais seguirão a ordem abaixo, considerando que a condição anterior seja “Zero”.

**01 – Config > Outros > Ambiente > Produto**

![](/images/2023/01/IR-Geral.png)

## Totali Backoffice

**02 – Principal > Produtos > Cadastro > Impostos > Federais**

![](/images/2023/01/IR-Produto.png)

##

## Totali Config

**03 – Config > Outros > Filiais> Tributação > Geral**

![](/images/2023/01/IR-Filial.png)

# **Utilização**

## Totali Backoffice

Principal > Produtos > Preços > Formação de Preço pelo Custo

Informe as [Condições de Busca] navegando nas abas [Dados Sobre], [Situação] e [Produto] e clique em [Pesquisar]. Na aba [Custo de Venda] será exibido o percentual e valor do IR para os produtos listados.

![](/images/2023/01/Formacao-de-Preco-pelo-Custo.png)

![](/images/2021/09/LogoGesti.png) [2022025817](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022025817)
