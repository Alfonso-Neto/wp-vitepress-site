---
title: Totali PoS – Filtrar Somente DAV sem Entrega
date: '2022-09-28'
description: 'Esta implementação visa isolar os DAV que possuem política de entrega,
  ou seja, somente DAV definidos como “Cliente Leva” ou “Retira
  no Depósito” serão listadas para serem finalizadas pelo operador de caixa.
  Esse processo contempla DAV provenientes tanto do Order Desktop, quanto do Order
  Web.  IMPORTANTE: Caso o cliente seja usuário dos dois módulos do … Ler mais'
categories:
- Documentação
- Totali
- Totali PoS
tags:
- DAV sem entrega
slug: totali-pos-filtrar-somente-dav-sem-entrega
featured_image: ''
---

Esta implementação visa isolar os DAV que possuem política de entrega, ou seja, somente DAV definidos como “Cliente Leva” ou “Retira no Depósito” serão listadas para serem finalizadas pelo operador de caixa. Esse processo contempla DAV provenientes tanto do Order Desktop, quanto do Order Web.

**IMPORTANTE**: Caso o cliente seja usuário dos dois módulos do Order (Desktop e Web), o parâmetro [USA_ORDER_DESK_WEB] deve estar ativo no Commerce Web.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[‘DAV_SEM_ENTREGA‘ – Filtrar somente DAV sem entrega no PoS?**] para que sejam listados no Totali PoS, somente os orçamentos definidos com Tipo de Entrega “Cliente Leva” e “Retira no Depósito”.

O parâmetro pode ser “Geral” (Aplicado para todas as filiais) ou “Por Filial” (Aplicado somente para uma filial específica).

![](/images/2022/09/Parametro-DAV-sem-Entrega-01.png)

![](/images/2022/09/Parametro-DAV-sem-Entrega-02.png)

# **Utilização**

## Totali PoS

Com o parâmetro ativo, somente DAV gravados sem política de entrega, serão listados no Totali PoS para serem finalizados pelo operador de caixa.

Repare que foram feitos três DAV. Dois definidos como “Cliente Leva” e um como “Loja Entrega”.

![](/images/2022/09/DAV-Order-Web-02.png)

![](/images/2022/09/DAV-Order-Web-01-1.png)

Somente os DAV gravados como “Cliente Leva”, ou seja, opção que não demanda entrega, são listados no Totali PoS.

![](/images/2022/09/Tela-PoS-Pre-Venda-01.png)

![](/images/2022/09/Tela-PoS-Pre-Venda-02.png)

![](/images/2021/09/LogoGesti.png) [2022070605](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022072905)
