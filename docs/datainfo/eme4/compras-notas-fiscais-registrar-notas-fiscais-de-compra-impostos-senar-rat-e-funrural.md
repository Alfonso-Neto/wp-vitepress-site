---
title: EME4 – Compras – Notas Fiscais – Registrar Notas Fiscais
  de Compra – Impostos SENAR, RAT e FUNRURAL
date: '2020-03-12'
description: EME4 – Versão 05.02.00 | Disponibilizados impostos SENAR, RAT e
  FUNRURAL nas Notas Fiscais de Compras.
categories:
- EME4
- EME4 Compras
tags:
- Impostos
- NotasFiscaisCompras
- Tributações
slug: compras-notas-fiscais-registrar-notas-fiscais-de-compra-impostos-senar-rat-e-funrural
featured_image: ''
---

**EME4 – Versão 05.02.00**| Disponibilizados impostos **SENAR, RAT** e**FUNRURAL** nas Notas Fiscais de Compras.

| A **apuração** desses impostos não está contemplada nesse ajuste.

# **Configuração**

## **Tipos de Impostos**

Elementos Fundamentais > Impostos > Tipos de Impostos

Em [ ***Tipo***] informar [***SENAR*** ].

Os demais campos devem ser preenchidos conforme instruções específicas da área contábil da empresa.

| Executar o mesmo processo para os impostos **RAT** e **INSS FUNRURAL**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/TipoImpostoSenar.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/TipoImpostoRAT.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/TipoImpostoInssRunrural.png)

## **Tributações Produtos**

Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos

Selecionar [ ***SENAR*** ] na tributação de entrada e configurar a alíquota.

| Executar o mesmo processo para os impostos **RAT** e **INSS FUNRURAL**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/senar.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/RAT.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/inss.png)

## **Fornecedores**

Elementos Fundamentais > Relacionamentos > Fornecedores

Nas abas [ ***Parâmetros Tributação > Impostos Retidos***] marcar as opções [***Retém INSS***], [***Retém SENAR***] e [***Retém RAT*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/TribFornecedor.png)

## **Contabilização dos Impostos**

Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais

As empresas que necessitam fazer a contabilização de documento e dos impostos devem configurar a grade contábil.

Os atributos de contabilização dos impostos estão disponíveis em [ ***Parte Documento***], [ ***Item Produto***].

As variáveis disponibilizadas para utilização na fórmula para contabilização dos impostos são [***Tributação Item RAT***], [ ***Tributação Item SENAR***] e  [ ***Tributação Item INSS Funrural*** ] .

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/TIpoDoctoContabilização.png)

# **Utilização**

## **Registrar Notas Fiscais de Compra**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

Nas abas [ ***Tributação Produto > INSS/SENAR/RAT***] serão calculados os impostos [***INSS/SENAR/RAT*** ], respectivamente.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/NF_INSSFUNRURAL.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/NF_SENAR.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/NF_RAT.png)

## **Contabilização do Documento**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

A contabilização do documento pode ser consultada quando o registro estiver aberto ao clicar em [ ***Integrações***] ou no grid pelo botão [***F6***], aba [***Integrações*** ].

![](/images/2020/03/contabilizacao.png)

![](/images/2021/03/Logo_Gest_2.png) 2019109321
