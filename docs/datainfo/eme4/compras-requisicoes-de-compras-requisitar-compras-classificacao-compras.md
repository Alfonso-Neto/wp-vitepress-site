---
title: EME4 – Compras – Requisições de Compras – Requisitar Compras
  – Classificação Compras
date: '2019-07-09'
description: EME4 – Versão 04.04.00 | Parâmetro [ Classificação Compras ] melhora
  controle e organização dos itens de compras – e sem interferir nos cálculos
  do sistema.
categories:
- EME4
- EME4 Compras
tags:
- RequisiçõesCompras
slug: compras-requisicoes-de-compras-requisitar-compras-classificacao-compras
featured_image: ''
---

**EME4 – Versão 04.04.00**| Parâmetro [***Classificação Compras*** ] melhora controle e organização dos itens de compras – e sem interferir nos cálculos do sistema.

# **Configuração**

## **Classificação Compras**

Elementos Fundamentais > Configurações Gerais > Classificação Compras

Informar [ ***Código***], [***Descrição***] da classificação de compra e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/ClassCompra1.png)

Parâmetro Empresa

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Definir algumas configurações referentes movimentação de compras que não utilizam Tipo de Documento como, por exemplo, [ ***Requisição de Compra***] e [***Solicitação de Serviço*** ].

Em [ ***Compras***], [***Compras***], aba [***Requisição/Solicitação Compra*** ] foram criados dois novos parâmetros:

**Habilitar Classificação Compras:**

- **Não Habilitar:**campo “Class. Compra” não será mostrado nos documentos;
- **Habilitar e Permite Informar**: campo “Class. Compra” será mostrado nos documentos, permitindo que o usuário informe/altere o valor;
- **Habilitar e Obriga Informar:** campo “Class. Compra” será mostrado nos documentos, obrigando que o usuário informe/altere o valor;
- **Habilitar e Não Permite Informar:** campo “Class. Compra” será mostrado nos documentos, não permitindo que o usuário informe/altere o valor (ficando disponível, portanto, apenas para consulta);
- **Habilitar e Consiste Conforme Conta Financeira Exceto Padrão:**campo “Class. Compra” será mostrado nos documentos, obrigando que o usuário informe/altere o valor caso, no Cadastro de Conta Financeira, o campo [ ***Permite centro de custo*** ] for igual a [***Exceto Padrão***] .

**Class. Compra Padrão:** valor padrão a ser mostrado no campo “Class. Compra” nos documentos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/ClassCompra2.png)

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Compras > Devoluções Compras

Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais

Elementos Fundamentais > Tipos de Documentos > Compras > Ordens Compra

Nas abas [ ***Geral***], [***Geral***] selecionar [***Habilitar Classificação Compras***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/ClassCompra4.png)

# **Utilização**

## **Requisitar Compras**

Compras > Requisições de Compras > Requisitar Compras

Compras > Solicitações de Serviços > Solicitar Serviços

Compras > Ordens de Compra > Registrar Ordens de Compra

Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

Compras > Devolução de Compras > Registrar Devoluções de Compra

| O campo [ ***Class. Compra***] será mostrado na aba [***Outros Dados***] somente se a configuração referente a este campo, e constante nos parâmetros da empresa, for diferente de [ ***Não Habilitar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/ClassCompra5.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/ClassCompra6.png)

![](/images/2019/07/ClassCompra7-1.png)
