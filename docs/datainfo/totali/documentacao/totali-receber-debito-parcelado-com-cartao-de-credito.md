---
title: Totali PoS – Receber Débito Parcelado com Cartão de Crédito
date: '2022-11-10'
description: Implementada a possibilidade de receber débitos de clientes de forma
  parcelada com cartão de crédito via TEF ou cartão manual.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Cartão de Crédito
slug: totali-receber-debito-parcelado-com-cartao-de-credito
featured_image: ''
---

Implementada a possibilidade de receber débitos de clientes de forma parcelada com cartão de crédito via TEF ou cartão manual.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘PARCELAS_CARTAO_CRE’ – Permite receber débitos de clientes com cartão de crédito no Totall PoS?**] para permitir que o recebimento de parcelas via cartão de crédito possa ser realizado.

![](/images/2022/11/Parcelar-Deb-com-Cartao.png)

![](/images/2022/11/Parcelar-Deb-com-Cartao-II.png)

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘NUM_MAX_PARC_REC_CRT’ – Número máximo de Parcelas no Recebimento de Parcelas com Cartão de Crédito**] e definir o número máximo de parcelas permitido para receber débito parcelado.

![](/images/2022/11/Numero-Max-de-Parcelas-em-CC.png)

![](/images/2022/11/Numero-Max-de-Parcelas-em-CC-II.png)

# **Utilização**

No Totali PoS, com os parâmetros acima ativos, acessar a função [400 – Recebimento de Débitos de Clientes], selecionar o cliente e a(s) parcela(s) a receber, confirmar pela tecla [F12] e selecioare o meio de pagamento [Crédito via TEF] ou [Cartão de Crédito].

![](/images/2022/11/Rec-Deb-Par-01.png)

Informar o valor, a quantidade de parcelas e pressionar [F12] para concluir a operação. São permitidas várias composições nessa operação, podendo receber parte do valor do pagamento em dinheiro e parte em cartão de crédito parcelado, por exemplo.

![](/images/2022/11/Rec-Deb-Par-02.png)

Para recebimento em cartão de crédito manual, o procedimento é basicamente o mesmo, havendo somente a necessidade de informar os dados do comprovante impresso.

![](/images/2022/11/Rec-Deb-Par-03.png)

![](/images/2021/09/LogoGesti.png) [2022104677](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022104677)
