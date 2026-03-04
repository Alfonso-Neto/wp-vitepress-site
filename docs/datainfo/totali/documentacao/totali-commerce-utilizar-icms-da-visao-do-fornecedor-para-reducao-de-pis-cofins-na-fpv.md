---
title: Totali Commerce – Utilizar ICMS da visão do fornecedor para redução de
  PIS/COFINS na FPV
date: '2025-11-03'
description: 'Totali Commerce: A partir da versão 6.8 r6 – Totali Totali PoS:
  A partir da versão 15.8 r6 IMPORTANTE: Para fazer uso desse benefício, consulte
  seu contador. Os parâmetros de sistema (PIS_S_ICMS_VEN / PIS_S_ICMS_COM), devem
  serem configurados de acordo com a necessidade do cliente.'
categories:
- Documentação
- Totali
- Totali Commerce
tags:
- ICMS na FPV
slug: totali-commerce-utilizar-icms-da-visao-do-fornecedor-para-reducao-de-pis-cofins-na-fpv
featured_image: ''
---

**Totali Commerce: A partir da versão 6.8 r6 –Totali Totali PoS: A partir da versão 15.8 r6**

**IMPORTANTE**: Para fazer uso desse benefício, consulte seu contador.

Os parâmetros de sistema (PIS_S_ICMS_VEN / PIS_S_ICMS_COM), devem serem configurados de acordo com a necessidade do cliente.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[PIS_S_ICMS_COM_FOR’, ‘Utilizar ICMS da visão do fornecedor para redução de PIS/COFINS na FPV?**], para que, na formação do preço de venda,  seja utilizado o valor do ICMS da visão do fornecedor da aba [Produtos] no registro de compras.

Opções de uso: Somente Geral

![](/images/2025/11/Parametro_Reduz_ICMS_Base_Pis_Cofins_Visao_Fornecedor-3.png)

# **Utilização**

## Totali Backoffice

Principal > Compras > Registro

Em um registro de compra existem duas visões de impostos possíveis na aba [Produto]. A Visão do Fornecedor e a Visão da Empresa. A primeira não pode ser alterada, permanecendo conforme os valores da nota de entrada.

A segunda visão, ou seja, a Visão da Empresa, pode-se alterar o valor do percentual de ICMS e isso faz com que a base de PIS/COFINS seja alterada também, tendo impacto direto na formação de preço de venda.

Ao ativar o parâmetro, isso não mais acontece, mantendo sempre o valor do ICMS da Visão do Fornecedor para redução da base de PIS/COFINS.

![](/images/2025/11/Reduz_ICMS_Base_Pis_Cofins_Visao_Fornecedor_01.png)

![](/images/2025/11/Reduz_ICMS_Base_Pis_Cofins_Visao_Fornecedor_02.png)

[**![](/images/2021/09/LogoGesti.png)**2025091354](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025091354)
