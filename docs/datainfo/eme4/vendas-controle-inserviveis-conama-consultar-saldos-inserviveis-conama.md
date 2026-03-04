---
title: Vendas – Controle Inservíveis Conama – Consultar Saldos Inservíveis
  CONAMA
date: '2022-01-12'
description: EME4 – Versão 05.11.00 | Controle/consulta de saldos inservíveis
  CONAMA.
categories:
- EME4
- EME4 Vendas
tags:
- CONAMA
- Saldos Inservíveis
slug: vendas-controle-inserviveis-conama-consultar-saldos-inserviveis-conama
featured_image: ''
---

**EME4 – Versão 05.11.00**| Controle/consulta de **saldos inservíveis CONAMA.**

| **Controle de inservíveis** (materiais abrangendo produtos vencidos ou que, por algum motivo, não podem mais ser comercializados) conforme CONAMA (Conselho Nacional de Meio Ambiente).

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais/Devoluções Compras

Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais/Devoluções Vendas

Elementos Fundamentais > Tipos de Documentos > Remessa/Retorno > Remessa Entrada/Retorno Entrada

Editar tipo de documento.

Nas abas [ ***Integração Documento***], [***CONAMA – Controle Inservíveis***] selecionar [***Forma de Integração***] e informar [***Data Início Integração*** ].

Selecionar [ ***Tipo Data***], informar [***Espécie Volume***] e [***Confirmar*** ].

| Tipos de Documentos Notas Fiscais de Vendas, Notas Fiscais de Devoluções Compras e Retornos de Entrada geram débitos. Notas Fiscais de Compras, Notas Fiscais de Devoluções de Vendas e Remessas de Entrada, por sua vez, geram créditos.

| Para a geração dos lançamentos de crédito/débito via integração é necessário calcular os volumes de entrega sendo obrigatório, portanto, selecionar [ ***Espécie Volume*** ].

![](/images/2022/01/Conama-4.png)

# **Utilização**

## **Filiais**

Elementos Fundamentais > Estrutura Interna > Filiais

Editar filial.

Na aba [ ***Saldo CONAMA Inservíveis***] é possível consultar [***Saldo*** ] (entrada e saída de débitos/créditos) dos inservíveis da filial.

![](/images/2022/01/Conama-3.png)

## **Clientes**

Elementos Fundamentais > Relacionamentos > Clientes

Editar cliente.

Nas abas [ ***Dados Identificação***], [***Saldo CONAMA Inservíveis***] é possível consultar [***Saldo*** ] (movimentações de débito/crédito) dos inservíveis do cliente.

![](/images/2022/01/Conama-2.png)

## **Fornecedores**

Elementos Fundamentais > Relacionamentos > Fornecedores

Editar fornecedor.

Nas abas [ ***Dados Identificação***], [***Saldo CONAMA Inservíveis***] é possível consultar [***Saldo*** ] (movimentações de débito/crédito) dos inservíveis do fornecedor.

![](/images/2022/01/Conama-1.png)

## **Consultar Saldos Inservíveis CONAMA**

Vendas > Controle Inservíveis Conama > Consultar Saldos Inservíveis CONAMA

Informar [ ***Período*** ] para consultar os saldos por filial.

Selecionar/marcar [ ***Filial***] e clicar em [**+** ] para incluir um lançamento manualmente.

![](/images/2022/01/Conama-5b.png)

Selecionar [ ***Documento***], [***Natureza***] (Crédito/Débito), informar [***Peso***] e [***Obs***] (caso necessário) e [***Confirmar*** ].

![](/images/2022/01/Conama-12.png)

Ao confirmar o lançamento manual, o saldo da filial já é atualizado.

Em [ ***Ações***], [***Recalcular Saldo*** ] é possível, caso seja necessário, recalcular os saldos.

## **Registrar Notas Fiscais de Compras**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compras

Incluir Nota Fiscal de Compras.

Nas abas [ ***Dados Entrega Compra***], [***Volume Entrega***] informar [***Peso Bruto***] e [***Espécie Volume*** ] (além de outros campos caso sejam necessários).

| [ ***Espécie Volume***] (conforme configurado no Tipo de Documento) e [***Peso Bruto*** ] serão utilizados para calcular o saldo inservível.

![](/images/2022/01/Conama-6.png)

Ao [ ***Confirmar*** ] a Nota Fiscal de Compras é efetuada a integração CONAMA – Controle Inservíveis (conforme configurada no Tipo de Documento).

![](/images/2022/01/Conama-11.png)

Em **Vendas > Controle Inservíveis Conama > Consultar Saldos Inservíveis** CONAMA, na aba [***Lançamentos Controle Inservíveis*** ] é possível consultar o saldo de inservíveis recalculado conforme o lançamento de crédito.

![](/images/2022/01/Conama-7.png)

| [ ***Tipo***] =**Manual** indica que o lançamento de crédito (+)/débito (-) foi feito manualmente e pode ser excluído. Por sua vez, [***Tipo***] =**Automático** refere-se ao lançamento incluído automaticamente via Integração Documento CONAMA – Controle Inservíveis e não pode ser excluído.

![](/images/2022/01/Conama-8.png)

Em **Elementos Fundamentais > Estrutura Interna > Filiais **, na aba [***Saldo CONAMA Inservíveis***], tem-se o [***Saldo*** ] da filial.

![](/images/2022/01/Conama-9.png)

Em **Elementos Fundamentais > Relacionamentos > Fornecedores **, nas abas [***Dados Identificação***], [***Saldo CONAMA Inservíveis***] tem-se o [***Saldo*** ] do fornecedor.

![](/images/2022/01/Conama-10.png)

![](/images/2021/09/LogoGesti.png) 2021063030
