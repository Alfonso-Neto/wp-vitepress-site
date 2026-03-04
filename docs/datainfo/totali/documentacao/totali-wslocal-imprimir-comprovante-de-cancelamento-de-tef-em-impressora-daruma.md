---
title: Totali WSLocal – Imprimir comprovante de cancelamento de TEF em Impressora
  Daruma
date: '2025-04-25'
description: Totali Middleware – Versão 6.7 Parametrização para garantir a impressão
  do comprovante do cancelamento de operações de crédito e débito via TEF.
categories:
- Documentação
- Totali
- Totali PoS Pro
tags:
- Imprime comprovante TEF Daruma
- Timeout Daruma
slug: totali-wslocal-imprimir-comprovante-de-cancelamento-de-tef-em-impressora-daruma
featured_image: ''
---

**Totali Middleware – Versão 6.7**

Parametrização para garantir a impressão do comprovante do cancelamento de operações de crédito e débito via TEF.

# **Configuração**

## Totali WSLocal

No arquivo [TotallWSLocal.ini] localizado na pasta do Middleware, adicione a parametrização a seguir para que o comprovante do cancelamento de operações de venda com cartão de crédito ou débito via TEF, seja impresso corretamente nas impressoras Daruma, modelo DR700.

Parâmetro: intervalo_entre_bytes_daruma=750, onde o valor [750] é o “timeout” em milissegundos.

![](/images/2025/04/WSLocal_timeout_daruma.png)

![](/images/2021/09/LogoGesti.png) [2025024916](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025024916)
