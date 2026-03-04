---
title: EME4 – Estoque – Requisições Materiais – Registrar Alçadas
  – Valor Máximo Total Requisição de Materiais/Consumo
date: '2020-07-15'
description: EME4 – Versão 05.03.00 | Opção [ Valor Máximo Total Requisição
  de Materiais/Consumo ] para criação de alçada.
categories:
- EME4
- EME4 Estoque
tags:
- Alçadas
- RequisiçõesMateriais
slug: estoque-requisicoes-materiais-registrar-alcadas-valor-maximo-total-requisicao-de-materiais-consumo
featured_image: ''
---

**EME4 – Versão 05.03.00**| Opção [***Valor Máximo Total Requisição de Materiais/Consumo*** ] para criação de alçada.

# **Configuração**

## **Empresas**

Elementos Fundamentais > Estrutura Interna > Empresas

Editar empresa e na aba [ ***Geral Atributos***] marcar a opção [***Utiliza Política de Requisição de Materiais*** ].

![](/images/2020/07/Alcada_ReqMateriais-1.png)

## **Registrar Alçadas**

Estoque > Requisições Materiais > Registrar Alçadas

Criar uma alçada para o tipo de bloqueio [ ***Valor Máximo Total Requisição de Materiais/Consumo*** ].

No exemplo tem-se os valores R$ 100,00 e R$ 100.000,00:

- Requisições abaixo de R$ 100,00 não serão bloqueadas;
- Requisições de R$ 100,00 até R$ 99.999,00 devem ser liberadas pelo Gestor e;
- Requisições a partir de R$ 100.000,00 devem ser liberadas por um nível superior ao Gestor (Diretor).

# **Utilização**

## **Requisitar Materiais**

Estoque > Requisições Materiais > Requisitar Materiais

![](/images/2020/07/Alcada_ReqMateriais-2-1.png)

Em [ ***Requisitar Materiais*** ], após incluir um item, será calculado o total do item (Custo Médio x Qtde Solicitada).

Ao confirmar a requisição de materiais o valor total de todos os itens serão somados.

Caso o valor total exceda o valor configurado na alçada, os itens serão bloqueados.

![](/images/2020/07/Alcada_ReqMateriais-3.png)

## **Liberar Bloqueios Requisição**

Estoque > Requisições Materiais > Liberar Bloqueios Requisição

Na tela [ ***Liberar Bloqueios Requisição*** ] tem-se a lista de itens das requisições bloqueadas.

A liberação deve ser feita item a item.  Caso a soma total dos itens ultrapasse o valor (no exemplo, R$ 100.000,00) configurado para o nível de alçada “Gestor”, o item só poderá ser liberado pela alçada superior, isto é, “Diretor”.

![](/images/2020/07/Alcada_ReqMateriais-4.png)

![](/images/2021/03/Logo_Gest_2.png) 2020031609
