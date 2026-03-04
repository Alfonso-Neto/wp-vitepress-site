---
title: EME4 – Remessas – Notas Fiscais Remessas Recebidas – Registrar
  Notas Retorno – Buscar Chave NFe para tag NFRef via PEPS
date: '2021-06-22'
description: EME4 – Versão 05.08.00 | Referência da chave NFe da NF de remessa
  de entrada na NF de retorno.
categories:
- Coonagro
- EME4
- Remessas
tags:
- NotasFiscaisRemessas
- PEPS
slug: remessas-notas-fiscais-remessas-recebidas-registrar-notas-retorno-buscar-chave-nfe-para-tag-nfref-via-peps
featured_image: ''
---

**EME4 – Versão 05.08.00**| Referência da **chave NFe** da NF de remessa de entrada na NF de retorno.

# **Configuração**

## **Parâmetros Filiais**

Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais

Em [ ***Nota Fiscal Eletrônica***], [***Documento NFe***], marcar [***Buscar Chave NFe para tag NFRel via PEPS***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/BuscarChaveNFe-1.png)

| Este recurso está disponível, também, em [ ***Documento Eletrônico***], [***Documento Eletrônico***], aba [***Parâmetros NFe*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/BuscarChaveNFe-4.png)

| **Nota Técnica **: recurso consta nos módulos** M3NotaFiscalEletronica **(sem middleware) e** M3DoctoEletronico** (com middleware).

# **Utilização**

## **Emissão**

Extração de informações > Nota Fiscal Eletrônica > Emissão

Para gerar o XML com a tag [ ***NFRef***] informar [***Série***], [***Período***], [***Data/Hora Saída***], [***Situação***] e [***Vias adicionais DANFe***] para efetuar o filtro, selecionar as NFs e [***Gerar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/BuscarChaveNFe-3.png)

## **Registrar Notas Retorno**

Remessas > Notas Fiscais Remessas Recebidas > Registrar Notas Retorno

Editar uma Nota Fiscal de Retorno.

Na aba [ ***Pedido***] é possível visualizar [***Movimentação PEPS*** ].

Ao utilizar um documento de notas de retorno com movimentação PEPS, a tag [ ***NFRef*** ] do XML será buscada do documento de origem conforme PEPS dos itens do documento.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/BuscarChaveNFe-2.png)

![](/images/2021/03/Logo_Gest_2.png) 2021046847
