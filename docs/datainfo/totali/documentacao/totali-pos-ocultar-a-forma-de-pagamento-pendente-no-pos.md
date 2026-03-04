---
title: Totali PoS – Ocultar a Forma de Pagamento Pendente no PoS
date: '2022-10-14'
description: Modificada a tela de “Meios de Pagamento” através de parâmetro
  para não mais exibir a opção (botão) “Pendente” para contemplar clientes
  com integração com EME4, os quais não devem utilizar essa forma de recebimento para
  não gerar erros na integração.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Integração EME4 Totali
- Pagamento Pendente
slug: totali-pos-ocultar-a-forma-de-pagamento-pendente-no-pos
featured_image: ''
---

Modificada a tela de “Meios de Pagamento” através de parâmetro para não mais exibir a opção (botão) “Pendente” para contemplar clientes com integração com EME4, os quais não devem utilizar essa forma de recebimento para não gerar erros na integração.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘OCULTARPGTOPENDENTE’ – Ocultar a forma de pagamento pendente no PoS?**] para que, nas operações de venda no Totali PoS, na tela [Meio de Pagamento] não seja mais exibido o botão [Pendente], evitando seu uso indevido por parte do operador.

![](/images/2022/10/Ocultar-Pagamento-Pendente-01.png)

![](/images/2022/10/Ocultar-Pagamento-Pendente-02.png)

# **Utilização**

No Totali PoS, com o parâmetro acima ativo, o botão [Pendente] não será mais exibido, impedindo a utilização e assim, evitando a geração de arquivos pendentes de integração.

– Telas demonstrativas com antes de depois da ativação do parâmetro.

![](/images/2022/10/PoS-Pendente-01.png)

![](/images/2022/10/PoS-Pendente-02.png)

![](/images/2021/09/LogoGesti.png) [2021111321](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2021111321)
