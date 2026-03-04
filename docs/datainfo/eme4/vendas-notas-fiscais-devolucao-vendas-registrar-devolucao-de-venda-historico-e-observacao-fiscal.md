---
title: EME4 – Vendas – Notas Fiscais Devolução Vendas – Registrar
  Devolução de Venda – Histórico e Observação Fiscal
date: '2020-12-11'
description: EME4 – Versão 05.05.00 | Variáveis [ Histórico ] e [ Observação
  Fiscal ] disponíveis no complemento de histórico dos tipos de documento Devolução
  e Devolução Complementar de Vendas.
categories:
- EME4
- EME4 Vendas
tags:
- DevoluçõesVendas
slug: vendas-notas-fiscais-devolucao-vendas-registrar-devolucao-de-venda-historico-e-observacao-fiscal
featured_image: ''
---

**EME4 – Versão 05.05.00**| Variáveis [***Histórico***] e [***Observação Fiscal*** ] disponíveis no complemento de histórico dos tipos de documento Devolução e Devolução Complementar de Vendas.

# **Configuração**

## **Tipos de Documentos**

### **Devoluções Vendas/Devoluções Complementares**

Elementos Fundamentais > Tipos de Documentos > Vendas > Devoluções Vendas

Elementos Fundamentais > Tipos de Documentos > Vendas > Devoluções Complementares

Criar/editar um tipo de documento de devolução de vendas/devolução complementar.

Na aba [ ***Contabilização Documento***], em [***Atributos Partida***], editar o atributo tipo [***Histórico*** ].

Em [ ***Complemento Histórico***] clicar em [***…*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Vendas_Variavel-2.png)

Na lista de complementos de históricos selecionar [ ***Histórico***] e [***Observação Fiscal***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Vendas_Variavel-3.png)

# **Utilização**

## **Gerar Integração por Documentos**

Elementos Fundamentais > Integração/Manutenção Documentos > Gerar Integração por Documentos

Filtrar os documentos de devolução.

No exemplo, abaixo, [ ***Tipo de Documento***] =**NFEDV004**(tipo de documento com as variáveis [***Histórico***] e [***Observação Fiscal*** ]).

Selecionar o documento (ex.: 71507) e clicar em [ ***Gerar Integração*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Vendas_Variavel-4-1.png)

Uma vez que o documento é **integrado com sucesso** é possível consultar e verificar as informações geradas a partir das variáveis configuradas.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Vendas_Variavel-5.png)

## **Registrar Devolução de Venda/Registrar Devolução de Venda Complementar**

Vendas > Notas Fiscais Devolução Vendas > Registrar Devolução de Venda

Vendas > Notas Fiscais Devolução Vendas > Registrar Devolução de Venda Complementar

No documento de devolução de venda (no caso, 71507) clicar em [ ***Integrações*** ].

Em [ ***Partidas***], coluna [***Compl. Histórico***] é possível visualizar as informações geradas através das variáveis [***Histórico***] e [***Observação Fiscal*** ].

![](/images/2020/12/Vendas_Variavel-6-1.png)

O valor da variável [ ***Histórico***] tem origem na aba [***Parcelamento***], campo [***Histórico*** ] do documento.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Vendas_Variavel-7a.png)

O valor da variável [ ***Observação Fiscal***] tem origem nas abas [***Resumo***], [***Dados Fiscais***], campo [***Observação Fiscal*** ] do documento.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Vendas_Variavel-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020067573
