---
title: Produção – Ordem de Produção – Registrar Ordem Produção –
  Composição Fixa
date: '2021-10-21'
description: EME4 – Versão 05.10.00 | Ordens de produção permitem utilizar serviços
  composição com (ou sem) composição fixa.
categories:
- EME4
- Produção
tags:
- Composições
- OrdensProdução
slug: producao-ordem-de-producao-registrar-ordem-producao-composicao-fixa
featured_image: ''
---

**EME4 – Versão 05.10.00**| Ordens de produção permitem utilizar serviços composição com (ou sem)**composição fixa**.

# **Configuração**

## **Manter Produtos Produzidos**

Produção > Manutenção Produtos/Serviços/Composição > Manter Produtos Produzidos

Editar produto produzido/acabado.

Na aba [ ***Serviços Composição***] editar o serviço composição, marcar/desmarcar [***Composição Fixa***] e [***Confirmar*** ].

- Ao marcar [ ***Composição Fixa***], na ordem de produção, [***Quantidade Total*** ] do serviço composição será fixa/mantida (independente da quantidade de itens a serem produzidos);

- Ao desmarcar [ ***Composição Fixa***], na ordem de produção, [***Quantidade Total*** ] do serviço composição será alterada/recalculada (conforme a quantidade de itens a serem produzidos).

![](/images/2021/10/OP_ComposicaoFixa-1.png)

# **Utilização**

## **Registrar Ordem Produção**

Produção > Ordem de Produção > Registrar Ordem Produção

Na ordem de produção, abas [ ***Item Produto***], [***Serviços Composição***], a [***Composição Fixa*** ] é mostrada marcada/desmarcada conforme configurações em Manter Produtos Produzidos.

![](/images/2021/10/OP_ComposicaoFixa-2.png)

Na aba [ **Item Produto**], supondo a [***QuantidadeItem Produto***] =**3** tem-se:

Montagem – Composição Fixa marcada (padrão)
Quantidade Total = Quantidade = 10,00

![](/images/2021/10/OP_ComposicaoFixa-6.png)

Montagem – Composição Fixa desmarcada
Quantidade Total = Quantidade x Quantidade Item Produto = 10 x 3 = 30,00

![](/images/2021/10/OP_ComposicaoFixa-5.png)

Corte e Dobra – Composição Fixa marcada (padrão)
Quantidade Total = Quantidade = 20,00

![](/images/2021/10/OP_ComposicaoFixa-4.png)

Corte e Dobra – Composição Fixa desmarcada
Quantidade Total = Quantidade x Quantidade Item Produto = 20 x 3 = 60,00

![](/images/2021/10/OP_ComposicaoFixa-3.png)

Soldagem – Composição Fixa desmarcada (padrão)
Quantidade Total = Quantidade x Quantidade Item Produto = 5 x 3 = 15,00

![](/images/2021/10/OP_ComposicaoFixa-8.png)

Soldagem – Composição Fixa marcada
Quantidade Total = Quantidade = 5,00

![](/images/2021/10/OP_ComposicaoFixa-7a.png)

![](/images/2021/09/LogoGesti.png) 20210310317
