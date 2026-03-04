---
title: EME4 – Integração Externa – Importação CT-e – Importar Conhecimento
  Transp. Eletrônico (Entrada) – Atribuir CST 90 quando Base de Cálculo de ICMS
  for 00
date: '2020-12-14'
description: EME4 – Versão 05.05.00 | Importação dos XMLs de CTes possibilitando
  atribuir CST “90” quando a base de cálculo de ICMS for “00”
  (zerada).
categories:
- EME4
- EME4 Financeiro
- Integração Externa
tags:
- ConhecimentosFrete
- CTes
- XMLs
slug: integracao-externa-importacao-ct-e-importar-conhecimento-transp-eletronico-entrada-atribuir-cst-90-quando-base-de-calculo-de-icms-for-00
featured_image: ''
---

**EME4 – Versão 05.05.00**| Importação dos **XMLs de CTes** possibilitando atribuir CST “90” quando a base de cálculo de ICMS for “00” (zerada).

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Despesas > Fornecedores > Documentos Fiscais
Elementos Fundamentais > Tipos de Documentos > Despesas > Fornecedores > Conhecimento Frete

Na aba [ ***Conhecimento de Frete***] clicar em [***Atribuir CST 90 Quando BC de ICMS for Zerada*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/tpdoctoConhecimentoFrete.png)

# **Utilização**

## **Importar Conhecimento Transp. Eletrônico (Entrada)**

Integração Externa > Importação CT-e > Importar Conhecimento Transp. Eletrônico (Entrada)

Em [ ***Tipo Importação***] selecionar** Despesas Fiscais ** ou** Faturas de Frete**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/importar.png)

Para que o parâmetro tenho efeito é necessário que a tag [ ***vBC*** ] do arquivo XML esteja zerada.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/importo.png)

## **Registrar Fatura Conhecimento Frete**

Financeiro > Despesas > Fornecedores > Registrar Documentos Fiscais
Financeiro > Despesas > Fornecedores > Registrar Fatura Conhecimento Frete

Caso o tipo de documento esteja com CST “00” fixo, este parâmetro será ignorado e assumido o CST “90”.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/conheicmento.png)

![](/images/2021/03/Logo_Gest_2.png) 2020083206
