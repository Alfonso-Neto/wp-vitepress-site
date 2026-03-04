---
title: Totali Checkout – Retirar a restrição que obriga base e valor de ICMS
  ST para CST 10 na Devolução de Compra
date: '2023-01-23'
description: Totali Checkout – Versão 5.8C r09 Commerce (Banco de Dados) –
  Versão 6.1G r01   Na devolução de compras, permitir devolver sem os valores de substituição
  tributaria informados quando a compra tem o CST 10.
categories:
- Totali
- Totali Checkout NF
tags:
- Devolução Compras Checkout
- ICMS ST CST 10
- RETIRAR RESTRICAO ST
slug: totali-checkout-retirar-a-restricao-que-obriga-base-e-valor-de-icms-st-para-cst-10-na-devolucao-de-compra
featured_image: ''
---

**Totali Checkout – Versão 5.8C r09**

**Commerce (Banco de Dados) – Versão 6.1G r01**

Na devolução de compras, permitir devolver sem os valores de substituição tributaria informados quando a compra tem o CST 10.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[‘RETIRAR_RESTRICAO_ST’, ‘Retirar a restrição que obriga base e valor de ICMS ST para CST 10 na Devolução de Compra?**], para o sistema não dar mais a mensagem dos campos de Substituição e permitir fazer a devolução. Quando o parâmetro estiver desmarcado, funcionará como antes validando os campos.

![](/images/2023/01/Parametro-Retira-ST-01.png)

# **Utilização**

F5 – Funções > B – Compra

Informe os dados da nota de origem para completar a operação de devolução.

![](/images/2023/01/Dev-Compras-Checkout-1024x793.png)

![](/images/2021/09/LogoGesti.png) [2022079541](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022079541)
