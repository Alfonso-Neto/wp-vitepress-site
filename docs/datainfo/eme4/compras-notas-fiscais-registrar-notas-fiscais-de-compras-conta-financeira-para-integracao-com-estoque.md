---
title: EME4 – Compras – Notas Fiscais – Registrar Notas Fiscais
  de Compras – Conta Financeira para Integração com Estoque
date: '2020-12-07'
description: EME4 – Versão 05.05.00 | Configuração da conta financeira para
  integrar/movimentar (ou não) estoque dos produtos registrados nas Notas Fiscais
  de Compras.
categories:
- EME4
- EME4 Compras
- EME4 Estoque
tags:
- ContasFinanceiras
- Integrações
- MovimentaçãoEstoque
slug: compras-notas-fiscais-registrar-notas-fiscais-de-compras-conta-financeira-para-integracao-com-estoque
featured_image: ''
---

**EME4 – Versão 05.05.00**| Configuração da **conta financeira** para integrar/movimentar (ou não) estoque dos produtos registrados nas Notas Fiscais de Compras.

# **Configuração**

## **Contas Financeiras**

Elementos Fundamentais > Estrutura Interna > Plano de Classificação > Contas Financeiras

Marcar a opção [ ***Não Integrar Estoque*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/confContaFinanceira.png)

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais

Nas abas [ ***Integração Documento***], [***Estoque Compras***] marcar [***Considerar Configuração Cta. Finan.*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/configTpDocto.png)

# **Utilização**

## **Registrar Notas Fiscais de Compras**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compras

No exemplo, abaixo, a Nota Fiscal de Compra possui dois itens:

14895 – conta financeira com o parâmetro [ ***Considerar Configuração Cta. Finan.*** ] marcado.

5 – conta financeira com o parâmetro [ ***Considerar Configuração Cta. Finan.*** ] desmarcado.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/nf_compra.png)

O produto 14895 **não** sofreu movimentação de estoque.

![](/images/2020/12/fichaMov_semMovimento.png)

Já o produto 5 sofreu movimentação de estoque.

![](/images/2020/12/fichaMov_comMovimento.png)

![](/images/2021/03/Logo_Gest_2.png) 2021028402
