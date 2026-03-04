---
title: EME4 – Estoque – Requisições Materiais – Requisitar Materiais
  – Geração Automática de Ordem de Compra
date: '2020-11-06'
description: EME4 – Versão 05.05.00 | Requisição de Materiais com geração automática
  de Ordem de Compra.
categories:
- EME4
- EME4 Estoque
- Orçamento
tags:
- RequisiçõesMateriais
slug: estoque-requisicoes-materiais-requisitar-materiais-geracao-automatica-de-ordem-de-compra
featured_image: ''
---

**EME4 – Versão 05.05.00**| Requisição de Materiais com **geração automática de Ordem de Compra**.

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Em [ ***Estoque***], aba [***Ordem Comp. via Req. Mat.***], selecionar [***Tipo Docto Ordem Compra da Req. Material***] e [***Histórico***] e clicar em [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-14.png)

## **Ordens Compras**

Elementos Fundamentais > Tipos de Documentos > Compras > Ordens Compras

Criar/editar um tipo de documento que seja utilizado para gerar ordens de compras a partir de requisições de materiais.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-2.png)

Na aba [ ***Integração Documento***], clicar em [***Orçamento***] e na aba [***Orçamento*** ] configurar as informações para que a ordem de compra integre com o módulo Orçamento.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-3.png)

# **Utilização**

## **Requisitar Materiais**

Estoque > Requisições Materiais > Requisitar Materiais

Ao [ ***Requisitar Materiais***], clicar em [***Incluir Item via Orçamento***], informar o item de produto e [***Confirmar*** ] a requisição de materiais.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-4_.png)

A cada requisição de materiais, o [ ***Saldo Orçamento***] é atualizado conforme [***Valor*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-15.png)

## **Registrar Ordens de Compras**

Compras > Ordens de Compras > Registrar Ordens de Compras

Ao confirmar a requisição de materiais tem-se a geração automática da ordem de compra.

Como [ ***Situação***] =**Bloqueado** deve-se liberar o bloqueio para que, na sequência, seja possível fazer a baixa da requisição.

Note que [ ***Valor Total da Ordem***] =**35,00**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-5.png)

## **Registrar Orçamento**

Orçamento > Registrar Orçamento

Em orçamentos é possível consultar os valores orçados, previstos e realizados, além de saldos, ref. a requisição de materiais.

Selecionar o cenário, clicar em [ ***Ações***] e [***Lançamentos*** ] para visualizar os lançamentos.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-6.png)

Clicar em [ ***Opções***], [***Filtrar Colunas***] e [***Vlr. Orçado***], [***Vlr. Previsto***], [***Vlr. Realizado***] e [***Vlr. Saldo*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-7.png)

Note que, como a requisição está bloqueada e, além disso, ainda não foi baixada, tem-se [ ***Vlr. Previsto***] =***-35,00***.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-8.png)

## **Liberar Bloqueios Requisição Consumo**

Estoque > Requisições Materiais > Liberar Bloqueios Requisição Consumo

Como a ordem de compra está com [ ***Situação***] =**Bloqueado** deve-se fazer a liberação do bloqueio.

Selecionar a requisição, informar [ ***Usuário***], [***Senha***] e [***Motivo***], clicar em [***Liberar***] e [***Sim*** ].

![](/images/2020/11/OCviaRequisicaoMateriais-9-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-10.png)

A [ ***Situação***] da requisição de materiais passa a ser, então,**Liberado**.

## **Baixar Requisição Material de Consumo**

Estoque > Requisições Materiais > Baixar Requisição Material de Consumo

Após a liberação do bloqueio é possível, então, efetuar a baixa da requisição de materiais.

Selecionar a requisição e clicar em [ ***Aplicar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-11.png)

A [ ***Situação***] da ordem de compra e da requisição de materiais passa a ser, então,**Fechado.**

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-13.png)

![](/images/2020/11/OCviaRequisicaoMateriais-12-1.png)

E os valores do orçamento são atualizados:

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
|  | **Vlr. Orçado**|**Vlr. Previsto**|**Vlr. Realizado**|**Vlr. Saldo** |
| **Antes da Baixa** | -5.100,00 | -35,00 | -3,45 | 5.065,00 |
| **Após a Baixa** | -5.100,00 | 0,00 | -38,45 | 5.100,00 |

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/OCviaRequisicaoMateriais-1a.png)

![](/images/2021/03/Logo_Gest_2.png) 2020075714
