---
title: EME4 – Remessas – Notas Fiscais Remessas Enviadas – Registrar
  Notas Remessa – Documento Saída Transferência Interna Remessa
date: '2019-05-03'
description: EME4 – Versão 04.03.00 | Vínculo entre Nota Fiscal de Remessa de
  Saída e Documento de Transferência Interna entre Almoxarifados e atributo de contabilização
  para informar o número da transferência interna.
categories:
- EME4
- EME4 Vendas
tags:
- Estoque
- Transferências
slug: remessas-notas-fiscais-remessas-enviadas-registrar-notas-remessa-documento-saida-transferencia-interna-remessa
featured_image: ''
---

**EME4 – Versão 04.03.00**| Vínculo entre **Nota Fiscal de Remessa de Saída** e**Documento de Transferência Interna entre Almoxarifados** e atributo de contabilização para informar o número da transferência interna.

# **Configuração**

## **Consulta de Atributos de Contabilização**

Elementos Fundamentais > Contabilização > Consulta de Atributos de Contabilização

Clicar em [ ***Ações***], [***Atualizar Atributos Contabilização*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/atrib_contabeis.png)

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Remessa/Retorno > Remessa Saída

Nas abas [ ***Geral***], [***Geral***] marcar  [***Gerar Saída Transferência Interna***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/TpDoctoRemessa.png)

Em [ ***Integrações***], [***Estoque Vendas***] selecionar [***Forma Integração***] = [***Agendado*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/TpDoctoRemessa_int_estoque.png)

Na aba [ ***Contabilização Documento***], em [***Parte Documento***] = [***Geral***], selecionar [***Tipo***] = [ ***Histórico***] (sendo [***Complemento Histórico***] = [***Nº Transferência*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/TpDoctoRemessa_int_contabil.png)

## Parâmetros Filial

Elementos Fundamentais > Configurações Gerais > Parâmetros Filial

Em [ ***Parâmetro Documento Estoque***] , selecionar [***Documento Saída Transferência Interna Remessa*** *].*

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/par_filial_estoque.png)

# **Utilização**

## **Registrar Notas Remessa**

Remessas > Notas Fiscais Remessas Enviadas > Registrar Notas Remessa

Ao registrar uma Nota Fiscal de Remessa e selecionar [ ***Almoxarifado Destino*** ], o sistema criará de forma automática uma transferência entre almoxarifados.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/remessa.png)

## **Registrar Saída Transferência Interna**

Estoque > Registrar Saída Transferência Interna

Após integração do estoque e geração da transferência entre almoxarifados, em [ ***Nº Documento Digitado*** ] constará o número da NFe que originou a transferência.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/saindatransferencia.png)

## **Consultar Lançamento Período**

Contabilidade > Lançamentos > Consultar Lançamento Período

Após a integração com a contabilidade é possível consultar [ ***Nº Docto***] e [***Compl. Histórico*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/lancamentpoContabil.png)
