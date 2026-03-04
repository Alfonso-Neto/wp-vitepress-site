---
title: EME4 – Vendas – Cotações/Pedidos Vendas – Liberar Cotações/Pedidos
  Bloqueados – Utiliza Seq. Liberação Alçada
date: '2021-01-15'
description: EME4 – Versão 04.04.00 | Permite que os níveis de liberação das
  alçadas da política de vendas e compras sejam realizados de acordo com uma sequência
  pré-definida.
categories:
- EME4
- EME4 Vendas
tags:
- Alçadas
- PedidosVendas
slug: vendas-cotacoes-pedidos-vendas-liberar-cotacoes-pedidos-bloqueados-utiliza-seq-liberacao-alcada
featured_image: ''
---

**EME4 – Versão 04.04.00**| Permite que os **níveis de liberação das alçadas da política de vendas e compras** sejam realizados de acordo com uma **sequência pré-definida**.

| Na existência, por exemplo, de **três níveis** (supervisor, gerente e diretor), o documento será disponibilizado para a aprovação do gerente somente após ter sido aprovado pelo supervisor, bem como aparecerá para o diretor, somente após ter sido aprovado pelos dois níveis anteriores (supervisor e gerente). A utilização de sequência de liberação de alçada permite que as liberações de alçada passem por todas as análises necessárias (técnica/financeira).

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Ao criar/editar parâmetros da empresa, em [ ***Geral***], [***Geral***], na aba [***Geral***], marcar a opção [***Utiliza Seq. Liberação Alçada***] e [**Confirmar** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/01/UtilizaSeqLiberacaoAlcada_1.png)

# **Utilização**

## **Definir Alçadas**

Vendas > Manutenção Comercial > Políticas > Definir Alçadas

Ao criar/editar um [ ***Tipo de Bloqueio***] (ex.: Inadimplência), informar [***Alçadas***], [***Níveis Alçada***] e [***Usuários Alçada*** ].

Em [ ***Níveis Alçada***], clicar em [***+*** ].

Informar [ ***Nome do Nível***] e [***Quantidade de Assinaturas***] e [***Confirmar*** ].

Note que o nível de alçada adicionado possui [ ***Q. Assin.***] (número de assinaturas necessárias) e [***Seq. Liberação*** ] (sequência/ordem da liberação).

Exemplo 1.

![](/images/2021/01/UtilizaSeqLiberacaoAlcada_2a-1.png)

Exemplo 2.

![](/images/2021/01/UtilizaSeqLiberacaoAlcada_3b-1.png)

## **Liberar Cotações/Pedidos Bloqueados e Bloqueios Ordem/NF de Compra**

Vendas > Cotações Vendas > Liberar Cotações Bloqueadas

Vendas > Pedidos Vendas > Liberar Pedidos Bloqueados
Compras > Ordens de Compras > Liberar Bloqueios Ordem de Compra
Compras > Notas Fiscais > Liberar Bloqueios NF de Compra

Nas telas de liberação de **cotações/pedidos de vendas bloqueados** e de **bloqueios de ordem/NFs de compras**, o bloqueio de alçada será listado somente para o usuário do primeiro nível (no Exemplo 1, para o supervisor A).  O e-mail de bloqueio (caso configurado) será enviado, também, somente a este usuário.

O documento será listado para o segundo nível somente após a aprovação do usuário do primeiro nível e após cumprir o número de assinaturas exigido. Por fim, será listado ao terceiro nível somente após a aprovação dos usuários do primeiro e segundo níveis.

No Exemplo 2, o documento será listado para o usuário do segundo nível **somente após a aprovação dos dois supervisores** do primeiro nível (A e B).

![](/images/2021/03/Logo_Gest_2.png) 2019082212
