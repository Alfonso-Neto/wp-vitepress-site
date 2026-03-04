---
title: Totali Commerce Web – Permitir Faturamento Parcial do Pedido de Transferência/Reposição
  já Separados
date: '2024-02-12'
description: Totali Commerce Web Esta parametrização fará com que pedidos de transferência
  entre filiais possam ser feitos com separação parcial (dos itens ou quantidade do
  item) dos itens do pedido. Para impedir que uma nota de transferência seja emitida
  sem a separação do total dos itens, o parâmetro deve ser desativado. Pode ser ativado
  de forma … Ler mais
categories:
- Sem categoria
tags: []
slug: totali-commerce-web-permitir-faturamento-parcial-do-pedido-de-transferencia-reposicao-ja-separados
featured_image: ''
---

**Totali Commerce Web**

Esta parametrização fará com que pedidos de transferência entre filiais possam ser feitos com separação parcial (dos itens ou quantidade do item) dos itens do pedido. Para impedir que uma nota de transferência seja emitida sem a separação do total dos itens, o parâmetro deve ser desativado.

Pode ser ativado de forma [Geral] e aplicado para todas as filiais ou por [Filial] que afeta somente a filial selecionada.

**Versão: 6.5 r1**

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[PERMITE_FAT_PARC_REP‘ – Permite Faturamento parcial do Pedido de Transferência/Reposição já separados CommerceWeb?**]  para que seja possível a emissão da NF-e mesmo que itens do pedido estejam pendentes de separação por alguma razão.

**Obs. A: Só funcionará quando o parâmetro (FORCA_SEP_TRANS) estiver igualmente ativo.**

**Obs. B: Verifique se o parâmetro (SEPARACAO_REPOSICAO) está ativo para permitir fazer a separação do pedido.**

![](/images/2024/02/Parametro-Permite-Faturamento-Parcial.png)

# **Utilização**

## Totali Commerce Web

Estoque > Pedidos de Transferência > Novo

- Com ambos os parâmetros acima citados ativos, faça um pedido de transferência;
- Autorize o pedido em **Estoque > Pedidos de Transferência > Autorizar**;
- Faça a separação parcial em **Separação > Separação de Mercadorias**;
- Faça a emissão da nota de transferência em **Estoque > Pedidos de Transferência > Transferência**.

Commerce Web impede a emissão da nota e alerta o usuário de que ainda há itens a serem separados e não fará a emissão do documento fiscal sem que todos os itens estejam separados.

![](/images/2024/02/Pedido-nao-Totalmente-Separado.png)

![](/images/2021/09/LogoGesti.png) [2023123163](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023123163)
