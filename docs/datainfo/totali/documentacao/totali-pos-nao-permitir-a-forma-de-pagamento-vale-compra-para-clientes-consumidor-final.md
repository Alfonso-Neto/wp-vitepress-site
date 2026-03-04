---
title: Totali PoS – Não permitir a forma de pagamento Vale-Compra para clientes
  consumidor final no PoS
date: '2022-10-11'
description: Clientes que possuem integração com EME4, não aceitam o uso de Vale-Compra
  em operações de venda “Consumidor Final”, sendo obrigatório informar
  um cliente com documento válido para que integração ocorra sem erros.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Integração EME4
- Vale-Compra
slug: totali-pos-nao-permitir-a-forma-de-pagamento-vale-compra-para-clientes-consumidor-final
featured_image: ''
---

Clientes que possuem integração com EME4, não aceitam o uso de Vale-Compra em operações de venda “Consumidor Final”, sendo obrigatório informar um cliente com documento válido para que integração ocorra sem erros.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais/Parâmetros por Filial

Ativar o parâmetro **[‘VALIDAVALECOMPRA‘ – Não permitir a forma de pagamento “Vale-Compra” para clientes consumidor final no PoS?**] para que, nas operações de venda no Totali PoS em que é usado um Vale-Compra como um meio de pagamento, seja exigido que o operador informe um documento válido e a operação contenha um cliente, evitando que ocorram erros e esses documentos fiquem parados na integração.

![](/images/2022/10/Parametro-Valida-Vale-Compra-01.png)

![](/images/2022/10/Parametro-Valida-Vale-Compra-02.png)

# **Utilização**

No Totali PoS, ao utilizar um Vale-Compra em uma operação de venda para “Consumidor Final”, será exibido um alerta ao operador que ele precisa cancelar a operação atual e reiniciar informando um documento válido.

– Informando um produto para iniciar uma operação de venda para “Consumidor Final”:

![](/images/2022/10/Operacao-consumidor-final-01.png)

– Ao não informar um cliente válido, um alerta será exibido:

![](/images/2022/10/Operacao-consumidor-final-02.png)

– A operação deverá ser cancelada e reiniciada informando um cliente válido:

![](/images/2022/10/Operacao-consumidor-final-03.png)

– Com cliente com documento válido informado, a operação prossegue normalmente:

![](/images/2022/10/Operacao-consumidor-final-04.png)

![](/images/2022/10/Operacao-consumidor-final-05.png)

![](/images/2021/09/LogoGesti.png) [2022099171](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022099171)
