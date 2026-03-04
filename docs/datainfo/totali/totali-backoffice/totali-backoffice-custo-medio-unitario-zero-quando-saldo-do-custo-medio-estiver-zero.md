---
title: Totali Backoffice – Custo Médio Unitário Zero Quando Saldo do Custo Médio
  Estiver Zero
date: '2022-11-16'
description: Implementada a possibilidade de não calcular o Custo Médio Legal Unitário
  quando produto estiver com estoque zero.
categories:
- Totali
- Totali Backoffice
tags:
- Custo Médio
slug: totali-backoffice-custo-medio-unitario-zero-quando-saldo-do-custo-medio-estiver-zero
featured_image: ''
---

Implementada a possibilidade de não calcular o Custo Médio Legal Unitário quando produto estiver com estoque zero.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘CM_ZERO_SEMEST’ – Custo Médio Unitário Zero quando Saldo do Custo Médio estiver Zero?**] para que produtos com saldo zero não recebam valores na tela de [Histórico] do Totali Backoffice.

![](/images/2022/11/CM_Zero-01.png)

![](/images/2022/11/CM_Zero-02.png)

## Totali Config

Produto > Tipos de Lançamentos

Selecione o tipo de lançamento e marque a opção [Movimenta Estoque Legal] para que o parâmetro considere o Saldo do produto quando realizada a movimentação de produtos pela tela [Lançamentos de Estoque] do Totali Backoffice e isso resulte em saldo “zero”.

![](/images/2022/11/Config-Estoque-Legal.png)

# **IMPORTANTE:**

A configuração acima deverá ser feita, caso o estoque tenha sido zerado através da opção [Lançamentos no Estoque] no Totali Backoffice, em [Principal > Produtos > Lançamentos no Estoque]. Somente com essa configuração o parâmetro será considerado.

# **Utilização**

No Totali Backoffice, acesse a tela [Histórico do Produto], informe a referência e clique em [Pesquisar]. Somente produtos com saldo positivo trarão informações do valor Unitário em Custo Médio Fiscal.

![](/images/2022/11/Produto-Saldo-Positivo-01.png)

![](/images/2022/11/Produto-Saldo-Positivo-02.png)

Caso o produto esteja com saldo “zero”, nenhuma informação será exibida.

![](/images/2022/11/CM_Zero-03.png)

![](/images/2022/11/CM_Zero-04.png)

![](/images/2021/09/LogoGesti.png) [2022102100](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022102100)
