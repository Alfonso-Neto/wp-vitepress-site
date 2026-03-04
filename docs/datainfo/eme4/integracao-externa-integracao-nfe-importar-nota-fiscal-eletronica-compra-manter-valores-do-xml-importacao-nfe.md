---
title: EME4 – Integração Externa – Integração NFe – Importar Nota
  Fiscal Eletrônica (Compra) – Manter valores do XML importação NFe
date: '2019-04-24'
description: EME4 – Versão 04.03.00 | Parâmetro permite importar as tributações
  iguais ao XML da NFe.
categories:
- EME4
- Integração Externa
tags:
- Importações
- XMLs
slug: integracao-externa-integracao-nfe-importar-nota-fiscal-eletronica-compra-manter-valores-do-xml-importacao-nfe
featured_image: ''
---

**EME4 – Versão 04.03.00**| Parâmetro permite **importar as tributações iguais ao XML da NFe**.

# **Configuração**

## **Importar Nota Fiscal Eletrônica (Compra)**

Integração Externa > Integração NFe > Importar Nota Fiscal Eletrônica (Compra)

Ao marcar [ ***Manter valores do XML importação NFe***] serão mantidos os valores do xml nas tags abaixo:

***pIPI**:* percentual do IPI;

***vBC***: base do IPI;

***vIPI***: valor do IPI;

***pICMSST***: percentual do ICMS ST;

***vBCST***: base do ICMS ST;

***vICMSST***: valor do ICMS ST;

***Orig***: classificação de Origem (segue alterando de 1 para 2 nos casos de importação);

***CST***: classificação Tributária (vai pegar da nota caso não esteja configurado no tipo de documento).

***ModBC***: modalidade da Base do ICMS;

***vBC***: base do ICMS;

**pICMS**: percentual do ICMS;

***vICMS***: valor do ICMS;

***pMVAST***: margem de valor agregado do ST;

***cEnq***: código do enquadramento do IPI;

***vBC, pPIS e vPIS***: serão importados, sendo que o CST deverá ser informado no tipo documento;

***vBC, pCofins e vCofins***  : serão importados, sendo que o CST deverá ser informado no tipo documento.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/04/importacao_Xml.png)

![](/images/2021/09/LogoGesti.png) 2017080195
