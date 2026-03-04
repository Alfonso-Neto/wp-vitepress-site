---
title: EME4 – Compras – Processo de Importação
date: '2023-12-27'
description: O processo de importação de uma ordem de compra com os valores repassados
  na Declaração de Importação e a Nota Fiscal de Compra, carregando as informações
  do processo de Importação.
categories:
- EME4 Compras
tags: []
slug: eme4-compras-processo-de-importacao
featured_image: ''
---

O processo de importação de uma ordem de compra com os valores repassados na Declaração de Importação e a Nota Fiscal de Compra, carregando as informações do processo de Importação.

# Configurações

**Documento de Ordem de Compra**

Estas configurações são somente para exemplo, você deve configurar os documentos conforme a necessidade da sua empresa.

**Caminho:** *Elementos Fundamentais > Tipos de Documentos > Compras > Ordens de Compra, selecionado o tipo de documento **OC003 – Ordem de Compras – IMPORTAÇÃO (INVOICE)*ABA:** *Partes Documento > Item Produto > Geral***Frete:** *Por Peso*

* [![](/images/2023/12/Import1.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import1/#main)*

## **Nota de Compra**

**Caminho:** *Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais, selecionado o tipo de documento **NFeC014 – NF Compras Mod.55 – (IMPORTAÇÃO) – Emissão Própria (N.2)*ABA:** *Partes Documento > Geral > Geral*

[![](/images/2023/12/Import2.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import2/#main)

**Caminho:** *Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais*

**ABA:** *Partes Documento > Geral > Geral, selecionar o parâmetro de Carregar dados Processo de Importação.*

[![](/images/2023/12/Import3.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import3/#main)

**ABA:** *Partes Documento > Item Produto > Geral***Carregar Frete Proporcional:** *Mantenha o checkbox marcado***Frete:** *Proporcional*

[![](/images/2023/12/Import4.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import4/#main)

**ABA:** *Partes Documento > Tributação > IPI
**Mantenha selecionadas as opções**
IPI Não Incide Desconto
IPI Não Incide Outras Despesas
IPI Incide Desconto Item*

[![](/images/2023/12/Import5.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import5/#main)

**Caminho:** *Partes Documento > Tributação > COFINS
**Mantenha selecionado**COFINS Soma no Total do Documento*

[![](/images/2023/12/Import6.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import6/#main)

**Caminho:** *Partes Documento > Tributação > PIS
**Mantenha selecionado**PIS Soma no Total do Documento*

[![](/images/2023/12/import7.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import7/#main)

# Processo de Importação

Registramos uma ordem de compra com os valores repassados na Declaração de Importação (DI).

**Caminho:** *Compras > Ordens de Compra > Registrar Ordens de Compra
[![](/images/2023/12/Import8.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import8/#main)*

A taxa de cambio da DI era 4,9455 (segue DI abaixo)

![](/images/2023/12/Import9-1.png)

Registramos um Processo de Importação.

**Caminho:** *Compras > Processo de Importação > Registrar Processo de Importação***ABA:** *Geral, preencha as informações*
[![](/images/2023/12/Import10.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import10/#main)

**ABA:** *Commercial Invoice > Ações > Transportar Itens Ordem*[![](/images/2023/12/Import11.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import11/#main)

**ABA:** *Valores, preencha Outras Despesas > Frete Rodoviário, informe Responsável Frete (destinatário, para que o mesmo some no valor total da Nfe)
**Outras Despesas** Taxa DI + AFRMM
**Frete:** 1.350,00 * 4,9455 = R$6.676,42*

[![](/images/2023/12/Import12.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import12/#main)

## Notas Fiscais

Registramos uma Nota Fiscal de Compra, carregando as informações do processo de Importação.

**Caminho:** *Compras > Notas Fiscais > Registrar Notas Fiscais de Compras, preenchemos o cabeçalho da Nota fiscal eletrônica (Nfe), e em Ações > Carregar Itens Ordem Compra Processo Importação, **Confirmar.
[![](/images/2023/12/Import13.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import13/#main)***

[![](/images/2023/12/Import14.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import14/#main)

[![](/images/2023/12/Import15.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import15/#main)

[![](/images/2023/12/Import16.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import16/#main)

[![](/images/2023/12/Import17.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import17/#main)

## Validação do Valor de Custo

**Caminho:** *Estoque > Consulta de Ficha de Movimentação Estoque
[![](/images/2023/12/Import18.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import18/#main)*

![](/images/2023/12/Import19-1.png)

[![](/images/2023/12/Import20.png)](https://docs.datainfo.inf.br/eme4-compras-processo-de-importacao/import20/#main)

##
