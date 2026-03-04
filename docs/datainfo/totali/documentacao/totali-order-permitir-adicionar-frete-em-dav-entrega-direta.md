---
title: Totali Order- Permitir Adicionar Frete em DAV Entrega Direta
date: '2025-12-01'
description: Totali Backoffice – Versão 6.8R7 Por padrão, uma Pré-Venda com
  tipo de entrega [Entrega Direta] não permitia inserir um valor de frete. Essa parametrização
  altera esse comportamento, ou seja, passa a permitir automaticamente a inserção
  de valores de frete nesse tipo de operação de venda.
categories:
- Documentação
- Totali Order
tags:
- DAV Entrega Direta
- Frete em DAV Entrega Direta
- Permite Frete Entrega Direta
slug: totali-order-permitir-adicionar-frete-em-dav-entrega-direta
featured_image: ''
---

**Totali Backoffice – Versão 6.8R7**

Por padrão, uma Pré-Venda com tipo de entrega [Entrega Direta] não permitia inserir um valor de frete. Essa parametrização altera esse comportamento, ou seja, passa a permitir automaticamente a inserção de valores de frete nesse tipo de operação de venda.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Geral

O parâmetro **[‘PERM_FRETE_ENT_DIRET’, ‘Permite adicionar frete para pedidos com entrega do tipo Entrega Direta (Depósito Entrega)?**] está inserido no sistema já ativo, ou seja, vai permitir gravar um DAV/Pré-Venda com valores de frete inclusos.

Caso o modelo de negócio deseje bloquear valores de frete quando o tipo de entrega for [Entrega Direta], deve-se desativar o parâmetro.

![](/images/2025/12/ParametroPERM_FRETE_ENT_DIRET.png)

# **Utilização**

Principal > DAV/Pré-Venda

Ao fazer um DAV com produtos que sejam com o [Tipo de Entrega] igual a [Entrega Direta] e adicionar um valor de Frete, será permitido gravar o mesmo, resgatar e emitir o documento fiscal.

![](/images/2025/12/DAV_Entrega_Direta_Com_Frete.png)

![](/images/2025/12/DAV_Entrega_Direta_Com_Frete-2.png)

[![](/images/2021/09/LogoGesti.png)](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025103031)[2025097756](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025097756)
