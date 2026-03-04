---
title: Totali PoS – Aplicar % de Desconto Máximo Permitido para o Usuário
date: '2020-07-21'
description: Totali PoS | Configuração no cadastro de usuários do Totali Backoffice
  nos campos [ % Desconto Máximo Permitido para Usuário ] e [ E-mail ] para ser exportado
  para o Totali PoS MOBI e ajustada a integração do Totali Commerce com Totali PoS
  Mobi.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Descontos
- Usuários
slug: totali-pos-aplicar-de-desconto-maximo-permitido-para-o-usuario
featured_image: ''
---

**Totali PoS**| Configuração no cadastro de usuários do Totali Backoffice nos campos [***% Desconto Máximo Permitido para Usuário***] e [***E-mail*** ] para ser exportado para o Totali PoS MOBI e ajustada a integração do Totali Commerce com Totali PoS Mobi.

| Totali Commerce – Versão 6.0C (ou superior)

| Totali Checkout – Versão  5.8B (ou superior) 

# **Configuração**

## **Configurações por Empresa**

WSMiddleware > Configurações por Empresa > POS Controle

É necessário configurar a base para realizar a exportação do Totali PoS Mobi.

Realizar a configuração por empresa.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/configuraçaoporempresa.png)

## **Integração**

WSMiddleware > Integração > POS Controle

Ativar a Integração.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/tempo.png)

## **Usuários**

Principal > Usuários > Cadastro

Após efetuar a configuração, realize o cadastro dos usuários no TTBackoffice.

O critério para envio de usuários é ter o campo Endereço de E-mail preenchido.

É validado também se o usuário não possui filial de alocação ou está sendo exportada a filial que o usuário está alocado (definido pelo CNPJ da empresa na configuração de empresa do Totali WSMiddleware).

Os campos exportados são [ ***% Desconto máximo Permitido para usuário***] e [***E-mail*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/descontoeemail.png)

| Campo [ ***E-mail*** ] é obrigatório.

Após realizar o cadastro do dado no usuário o sistema vai passar a integrar os percentuais e os mesmos podem ser acessados no PoS Controle.

## **Usuários**

POS Controle > Configuração > Usuários

Na tela [ ***Usuários*** ] é possível verificar o usuário cadastrado.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/POScontrole.png)
