---
title: BRConselhos – Cartão de crédito na Impressão de taxas e Solicitações
date: '2024-11-08'
description: Funcionalidade disponível a partir da versão 03.41.02.
categories:
- BR Conselhos
tags:
- 03.41.02
- Integração cartão
- Interno
slug: brconselhos-cartao-de-credito-na-impressao-de-taxas-e-solicitacoes
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.41.02.**

## **Descrição**

Este manual explica como configurar e utilizar o parâmetro de cartões para integração com o módulo de impressão de boletos e taxas, de modo a habilitar a opção de pagamento por cartão de crédito na tela de solicitação.

## **Configuração**

Habilitar Parâmetro de Cartões: 
Acesse Interno > Parâmetros > Financeiro > Parâmetros do módulo Financeiro > Integração cartão > Adicione ou edite um registro > no campo Locais, é possível adicionar um novo local denominado “Impressão Taxas e Solicitações”.

Caso essa opção não esteja selecionada, o botão “Cartão crédito” não será exibido na tela ImprimirBoletoTaxaSolicitacao.aspx (…/pgsPeticionamento/ImprimirBoletoTaxaSolicitacao.aspx), mantendo a interface para locais onde o pagamento com cartão não é necessário.

![](/images/2024/11/2024-11-08_15h35_56.png)

## Utilização

Ao selecionar o local “Impressão Taxas e Solicitações” dentro do parâmetro de Integração de cartão, a opção de “Cartão crédito” será habilitada automaticamente na tela de impressão de boletos de taxa.
Acesse a tela ImprimirBoletoTaxaSolicitacao.aspx (…/pgsPeticionamento/ImprimirBoletoTaxaSolicitacao.aspx). O botão de pagamento “Cartão crédito” aparecerá nesta tela, permitindo que o usuário prossiga com as rotinas de pagamento com cartão.

![](/images/2024/11/2024-11-08_15h44_54.png)**Informações Adicionais**

* Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
