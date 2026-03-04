---
title: Totali PoS – Não Permitir o Uso de Vale-Compra para Cliente Diferente
  do Titular do Vale
date: '2023-05-17'
description: Totali PoS – Versão 15.1B r52 – Totali Commerce – Versão
  6. 1G R03 Parâmetro criado para uso em clientes que utilizam o Totali PoS com integração
  com o EME4.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Vale-Compra
slug: totali-pos-nao-permitir-o-uso-de-vale-compra-para-cliente-diferente-do-titular-do-vale
featured_image: ''
---

**Totali PoS – Versão 15.1B r52 –Totali Commerce – Versão 6.1G R03**

Parâmetro criado para uso em clientes que utilizam o Totali PoS com integração com o EME4.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[‘VAL_CLI_VALECOMPRA‘, ‘Não permitir o uso do “Vale-Compra” para cliente diferente do titular do Vale no PoS?**], para impedir que um vale-compra que pertence ao cliente “A”, seja usado pelo cliente “B”. Somente o cliente titular do vale-compra pode usá-lo para que a integração ocorra sem erros.

![](/images/2023/05/Parametro-vale-compra-do-titular.png)

# **Utilização**

## Totali PoS

Em operações de venda para um cliente diferente de Venda ao Consumidor, ou seja, com um CPF//CNPJ válido, é possível usar um Vale-Compra como meio de pagamento total ou parcial, porém quando o Totali PoS possui integração com o EME4, o cliente da operação não pode diferente do cliente titular/proprietário do Vale-Compra, para que o integração de dados ocorra sem erros.

Nesses casos, com parâmetro acima ativado, ao tentar usar um Vale-Compra nessas condições, será exibida uma mensagem informando o operador que ele deve cancelar o operação atual e reiniciá-la informando o mesmo cliente que consta no Vale-Compra.

![](/images/2023/05/Vale-Compra-do-titular-PoS.png)

![](/images/2021/09/LogoGesti.png) [2023026710](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023026710)
