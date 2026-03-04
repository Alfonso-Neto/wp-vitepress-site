---
title: Totali Pos Pro – Solicitar o Motivo do Cancelamento de um Item ou da
  Venda
date: '2025-05-15'
description: 'Totali Commerce: A partir da versão 6.9r00 Essa parametrização visa
  possibilitar ao usuário informar o motivo do cancelamento total da operação de venda
  ou de um ou mais itens da venda.'
categories:
- Documentação
- Totali PoS Pro
tags:
- Cancelamento da venda
- Cancelamento de itens de venda
- Informar motivo do cancelamento
slug: totali-pos-pro-solicitar-o-motivo-do-cancelamento-de-um-item-ou-da-venda
featured_image: ''
---

**Totali Commerce: A partir da versão 6.9r00**

Essa parametrização visa possibilitar ao usuário informar o motivo do cancelamento total da operação de venda ou de um ou mais itens da venda.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[‘SOL_MOT_VEN_ITE_PERD’ – Define se o sistema deve solicitar o motivo do cancelamento de um item ou da venda.**]  para que , ao ser ativada, seja exibida uma tela com os motivos de desistência e usuário possa escolher um dos motivos da lista.

![](/images/2025/05/Parametro_Motivo_doCancelamento.png)

---

![](/images/2025/02/Importante.png)

O padrão do sistema será sempre o parâmetro desativado, ou seja, nunca será solicitado ao usuário informar o motivo do cancelamento.

---

## Totali Config

Acesse: Venda > Vendas Perdidas

Realize o cadastro dos motivos pelos quais um item ou uma venda será cancelada. Defina em qual situação ela será usada:

- **Ambas**: Será usado tanto no cancelamento de uma operação de venda ou de um ou mais itens da operação.
- **Venda**: Será usado somente quando o operador de caixa for cancelar toda a operação de venda.
- **Item**: Será usado somente quando o operador desejar cancelar um ou mais itens de uma venda e concluir a mesma.

![](/images/2025/05/TTConfig_Vendas_Perdidas.png)

# **Utilização**

## Totali Pos Pro

No cancelamento total de uma operação de venda, somente as opções definidas como [Ambos] e [Venda] serão listados entre as opções de escolha para o usuário.

![](/images/2025/05/Cancelar_Venda.png)

![](/images/2025/05/Cancelar_Venda2.png)

No cancelamento de um ou mais itens de uma operação de venda, somente as opções definidas como [Ambos] e [Item] serão listados entre as opções de escolha para o usuário.

![](/images/2025/05/Cancelar_Item_01-1.png)

![](/images/2025/05/Cancelar_Item_02-1.png)

![](/images/2025/05/Cancelar_Item_03-1.png)

![](/images/2025/05/Cancelar_Item_04-1.png)

No Fechamento de caixa, o usuário poderá visualizar todos os dados referentes aos cancelamentos efetuados, sejam vendas ou itens e o valor total

![](/images/2025/05/Fechamento-de-Caixa.png)

---

![](/images/2025/05/Dica_Usuario.png)

Na tela de seleção do motivo do cancelamento, utilize o botão [F7 ATIVOS] para exibir somente os motivos possíveis de serem utilizados.

---

## Totali Backoffice

Acesse: Principal > Vendas\Títulos > Manutenção > Aba [Itens abandonados na Venda]

Essa aba contêm os itens que foram cancelados durante a operação de venda.

![](/images/2025/05/Backoffice_Manutencao_de_Vendas.png)

![](/images/2021/09/LogoGesti.png) [2025047643](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025047643)
