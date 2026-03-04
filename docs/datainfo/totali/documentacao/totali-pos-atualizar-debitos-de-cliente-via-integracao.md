---
title: Totali PoS – Atualizar Débitos de Cliente Via Integração
date: '2024-05-20'
description: 'Totali PoS: A partir da versão 15.6 r1 A integração de dados funciona
  via agendamento que é disparado dentro de um intervalo de tempo, porém há situações
  em que essa integração precisa acontecer imediatamente para agilizar o recebimento.
  Essa implementação funciona como um “fura-fila”. Ao usar a funcionalidade,
  os dados são atualizados de forma imediata, … Ler mais'
categories:
- Documentação
- Totali
tags:
- Atualiza Débitos
- Débitos via Integração
slug: totali-pos-atualizar-debitos-de-cliente-via-integracao
featured_image: ''
---

**Totali PoS: A partir da versão 15.6 r1**

A integração de dados funciona via agendamento que é disparado dentro de um intervalo de tempo, porém há situações em que essa integração precisa acontecer imediatamente para agilizar o recebimento. Essa implementação funciona como um “fura-fila”. Ao usar a funcionalidade, os dados são atualizados de forma imediata, não havendo a necessidade de aguarda o agendamento.

# **Utilização**

## Totali PoS

Para clientes novos, use a função [400 – Recebimento de débitos de cliente], informe o documento e clique em [Atualizar Dados]. Aguarde alguns segundos para o Totali PoS faça a carga de dados para integrar os dados do cliente, suas vendas e parcelas aberta. Ao receber  a mensagem, clique em [Retorna] para acessar o cliente integrado e seus débitos.

![](/images/2024/05/Atualizar-Dados01.png)

![](/images/2024/05/Atualizar-Dados02.png)

Para clientes já cadastrados, use a função [400 – Recebimento de débitos de cliente], informe o documento, selecione o cliente e depois clique em [Atualizados Débitos] para novas vendas e parcelas sejam integradas.

![](/images/2024/05/Atualizar-Dados03-1.png)

![](/images/2024/05/Atualizar-Dados04.png)

Clique em [Retornar] para selecionar as parcelas e finalizar o recebimento.

![](/images/2024/05/Atualizar-Dados05.png)

![](/images/2021/09/LogoGesti.png) 2023126386
