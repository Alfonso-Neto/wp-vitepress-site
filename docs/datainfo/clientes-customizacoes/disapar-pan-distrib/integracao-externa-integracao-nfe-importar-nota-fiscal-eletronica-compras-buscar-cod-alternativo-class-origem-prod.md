---
title: EME4 – Integração Externa – Integração NFe – Importar Nota
  Fiscal Eletrônica (Compras) – Buscar Cod. Alternativo Class. Origem Prod.
date: '2022-01-10'
description: EME4 – Versão 05.10.01/05.11.00 | Importação de Notas Fiscais de
  Compras via arquivo XML para produtos com códigos alternativos iguais e CST ICMS
  diferentes (0 = Nacional e 1 = Estrangeiro/Importado).
categories:
- Disapar/Pan Distrib.
- EME4
- Integração Externa
tags:
- Importações
- NotasFiscaisCompras
- Produtos
slug: integracao-externa-integracao-nfe-importar-nota-fiscal-eletronica-compras-buscar-cod-alternativo-class-origem-prod
featured_image: ''
---

**EME4 – Versão 05.10.01/05.11.00**| Importação de Notas Fiscais de Compras via arquivo XML para **produtos com códigos alternativos iguais e CST ICMS diferentes** (0 = Nacional e 1 = Estrangeiro/Importado).

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Editar parâmetros da empresa.

Em [ ***Compras***], [***Compras***], na aba [***Geral***], marcar [***Buscar Cod. Alternativo Class. Origem Prod.***] e [***Confirmar*** ].

![](/images/2022/01/BuscarCodigoAlternativo1.png)

| Quando o fornecedor contém mais de um produto com mesmo código alternativo (nacional e importado), através do primeiro dígito do CST ICMS é agregado filtro dos produtos pelo código alternativo + classificação origem padrão do produto para busca do produto na **Importação NFe Compras ou Agendado.**

## **Arquivo XML**

No XML existem dois produtos iguais com [ ***Código Alternativo***] =**H0001380999,** porém com primeiros dígitos do CST ICMS diferentes: 0 (Nacional) e 1 (Importado).

![](/images/2022/01/BuscarCodigoAlternativo2.png)

![](/images/2022/01/BuscarCodigoAlternativo3.png)

## **Famílias Produtos**

Elementos Fundamentais > Produtos > Famílias Produtos

No EME4 existem dois produtos iguais, com códigos alternativos, filiais e fornecedores iguais e classificação origem padrão diferentes.

![](/images/2022/01/BuscarCodigoAlternativo6.png)

![](/images/2022/01/BuscarCodigoAlternativo4-1.png)

![](/images/2022/01/BuscarCodigoAlternativo5-1.png)

# **Utilização**

## **Importar Nota Fiscal Eletrônica (Compras)**

Integração Externa > Integração NFe > Importar Nota Fiscal Eletrônica (Compras)

O produto será incluído pela [ ***Classif. Origem Padrão*** ] através do primeiro dígito do CST ICMS informado no XML.

Caso não exista registro com o CST ICMS informado, a importação será realizada da maneira padrão, ou seja, pelo registro existente.

![](/images/2022/01/BuscarCodigoAlternativo7-1.png)

## **Registrar Notas Fiscais de Compras**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compras

Ao efetuar a importação tem-se a Nota Fiscal de Compras com os dois produtos:

![](/images/2022/01/BuscarCodigoAlternativo8-1.png)

![](/images/2021/09/LogoGesti.png) 2021118606
