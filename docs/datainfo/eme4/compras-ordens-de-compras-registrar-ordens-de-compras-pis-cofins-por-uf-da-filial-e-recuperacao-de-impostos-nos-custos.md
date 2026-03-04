---
title: EME4 – Compras – Ordens de Compras – Registrar Ordens de
  Compras – PIS/COFINS por UF da Filial e Recuperação de Impostos nos Custos
date: '2020-11-27'
description: EME4 – Versão 05.05.00 | Configuração dos impostos de PIS/COFINS
  através da tributação por UF da filial e tipo de movimentação podendo-se, inclusive
  definir na Tributação UF se será feita a recuperação de impostos para cálculo do
  preço de custo.
categories:
- EME4
- EME4 Compras
tags:
- Custos
- Impostos
- NotasFiscaisCompras
- OrdensCompras
slug: compras-ordens-de-compras-registrar-ordens-de-compras-pis-cofins-por-uf-da-filial-e-recuperacao-de-impostos-nos-custos
featured_image: ''
---

**EME4 – Versão 05.05.00**| Configuração dos impostos de **PIS/COFINS através da tributação por UF da filial e tipo de movimentação** podendo-se, inclusive definir na Tributação UF se será feita a recuperação de impostos para cálculo do preço de custo.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Compras > Ordens Compra

Nas abas [ ***Geral***], [***Geral***], em [***Permite Informar Tipo de Movimentação produto***], selecionar** Permite e Filtra Tipos de mov. do Perfil tributário** *ou* **Permite e Mostra todos Tipos de mov.( Não filtra perfil trib.)** a fim de possibilitar informar o tipo de movimentação na Ordem de Compra.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Cof.OrdeCompra.png)

## **Tributação Produtos**

Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos

Na tributação de entrada, na aba [ ***Classificações***] marcar [***Tem Cla. Trib. por UF Entrada*** ].

Desta forma, o sistema verificará se o Estado da filial possui tributação específica para o tipo de movimentação selecionado no documento.

| O cálculo da tributação por UF considera a **UF da filial**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Tributacao_produto.png)

Na aba [ ***CLASSIF. TRIB. UF. ENTRADA***] tem-se a aba [***PIS*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Tributacao_produto2.png)

E também a aba [ ***COFINS*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Tributacao_produto3.png)

Na aba [ ***Custos***] é possível recuperar PIS, COFINS, ICMS e IPI ao marcar [***Recupera PIS***], [***Recupera COFINS***], [***Recuperar ICMS***] e/ou [***Recuperar IPI*** ].

Caso a recuperação de imposto esteja desmarcada no produto, mas o tipo de movimentação utilizada no documento estiver configurado para recuperar o imposto, o valor dos impostos irá diminuir do valor líquido do item para compor o preço de custo.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Tributacao_produto4.png)

# **Utilização**

## **Registrar Ordens/Notas Fiscais de Compra**

Compras > Ordens de Compra > Registrar Ordens de Compra
Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

Ao registrar o documento de compra, selecionar [ ***Tipo Movimentação*** ] no cabeçalho do documento.

Serão consideradas as tributações dos impostos de PIS/COFINS por UF caso o Estado da filial selecionada possuir tributação específica para o tipo de movimentação selecionada, bem como realizada a recuperação de impostos nos custos.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/itemNf_pis.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/itemNf_Cofins.png)

Considerando o exemplo acima, note como ficou o [ ***Valor*** ] do produto.

1. 000,00 (Base) – 32,60 (PIS) – 32,70 (COFINS) = 934,70

![](/images/2020/11/ficha_movimentacao-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020081696
