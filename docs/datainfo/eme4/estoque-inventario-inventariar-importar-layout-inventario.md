---
title: EME4 – Estoque – Inventário – Inventariar – Importar Layout
  Inventário
date: '2021-07-02'
description: EME4 – Versão 05.06.00 | Importação de saldos de produtos para
  inventário.
categories:
- EME4
- EME4 Estoque
tags:
- Importações
- Inventário
slug: estoque-inventario-inventariar-importar-layout-inventario
featured_image: ''
---

**EME4 – Versão 05.06.00**| Importação de **saldos de produtos** para inventário.

# **Configuração**

## **Configuração de Importação Layout de Inventário**

Estoque > Inventário > Configuração de Importação Layout de Inventário

Clicar em [ ***+*** ] para configurar o leiaute do arquivo para importação de inventário.

![](/images/2021/07/EstoqueInventarioArq6.png)

Informar [ ***Coletor/Leitor***] (nome do leiaute de importação) e selecionar [***Importar Código*** ] (tipo de código a ser importado: Barras, Alternativo, Código Normal e Código Reduzido).

Informar a posição inicial e final dos campos [ ***Código***], [***Lote***] e [***Quantidade*** ].

![](/images/2021/07/EstoqueInventarioArq7.png)

Exemplo (considerando Código Reduzido):

Código(1-6)Quantidade(7-16)Lote(17-22) | Linha meramente explicativa. Não deve constar no arquivo.
0100100000200,00PADRAO
0100000000011,00PADRAO
…

![](/images/2021/07/EstoqueInventarioArq8.png)

| Ao efetuar o **zeramento de saldos**, se o produto Código = “123“, Lote = “050102” possui saldo físico = “0” (zero) e faturado pendente = “50” é necessário atribuir a este produto/lote um saldo = “50” para que o faturamento pendente seja zerado (0001230000050,00050102).

# **Utilização**

## **Inventariar**

Estoque > Inventário > Inventariar

Após incluir/selecionar um inventário, clicar em [ ***Ações***] [***Importar Layout Inventário*** ].

![](/images/2021/07/EstoqueInventarioArq1.png)

Selecionar [ ***Layout de Importação*** ].

![](/images/2021/07/EstoqueInventarioArq2.png)

![](/images/2021/07/EstoqueInventarioArq3.png)

Informar [ ***Arquivo***] (arquivo txt com as informações a serem importadas) e [***Importar*** ].

| Em [ ***Layout de Importação*** ] também é possível cadastrar um novo leiaute.

![](/images/2021/07/EstoqueInventarioArq4.png)

![](/images/2021/07/EstoqueInventarioArq5.png)

![](/images/2021/03/Logo_Gest_2.png) 2021038183
