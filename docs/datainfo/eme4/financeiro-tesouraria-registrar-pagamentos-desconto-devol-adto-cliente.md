---
title: EME4 – Financeiro – Tesouraria – Registrar Pagamentos –
  Desconto Devol. Adto Cliente
date: '2019-09-06'
description: EME4 – Versão 04.05.00 | Devolução de adiantamento ao cliente,
  possibilitando descontar e contabilizar o valor aplicado na Nota Fiscal de venda.
categories:
- EME4
- EME4 Financeiro
tags:
- Adiantamentos
- Clientes
- Devoluções
slug: financeiro-tesouraria-registrar-pagamentos-desconto-devol-adto-cliente
featured_image: ''
---

**EME4 – Versão 04.05.00**| Devolução de adiantamento ao cliente, possibilitando **descontar e contabilizar o valor aplicado na Nota Fiscal de venda**.

| Existem situações que a empresa aplica o desconto para o cliente no valor da parcela, e não no documento de venda. Para estes casos, ao efetuar a devolução de venda, o sistema gerava o valor do adiantamento integral ao cliente com o valor da Nota Fiscal de devolução sem o desconto concedido na venda. Na versão 04.05 foi disponibilizado o campo [ Desconto ] na devolução de adiantamento ao cliente, possibilitando descontar – e contabilizar – o valor aplicado na Nota Fiscal de venda.

# **Configuração**

## **Contas Financeiras**

Elementos Fundamentais >  Estrutura Interna > Planos de Classificações > Contas Financeiras

É necessário cadastrar uma conta especial para a conta financeira de desconto de devolução de adiantamento.

Esta conta especial é utilizada para que o usuário não precise informar a conta financeira de um desconto nas movimentações que possuírem desconto fazendo com que o sistema identifique-a automaticamente.

Selecionar a conta financeira de desconto de devolução de adiantamento (no exemplo, 3 – Desconto Dev. Adiantamento) e no campo [ ***Conta Especial/Código***] selecionar [***Desconto Dev. Adiantamento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/ContaEspecial.png)

## **Consulta dos Atributos de Contabilização**

Elementos Fundamentais > Contabilização > Consulta dos Atributos de Contabilização

Disponibilizado o atributo [ ***Desconto Devol. Adto Cliente***] para que sejam utilizados no [***Valor***] e [***Histórico*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/AtributosContabilizacao.png)

## **Pagamentos Diversos**

Elementos Fundamentais > Tipos de Documentos > Operações Tesouraria  > Pagamentos Diversos

Na integração com a Contabilidade será possível criar/editar a grade contábil e na aba [ ***Contabilização Documento***] utilizar o atributo [***Desconto Devol. Adto Cliente***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/AtributosContabilizacaoTipoDocumento.png)

| Valor Adiantamento a ser contabilizado = Valor Devolução Adiantamento + Desconto Devol. Adto Cliente.

# **Utilização**

Financeiro > Tesouraria > Registrar Pagamentos

O tipo de documento deve possuir a operação financeira [ **Devoluções Adiantamentos** ] para que possa ser feita a devolução de adiantamento ao cliente.

Ao incluir um registro de devolução, o campo [ **Valor** ] será carregado com o saldo do adiantamento.

Para **pagamento parcial** deve-se informar os campos [**Valor**] e [**Desconto**]. Ao informar, por exemplo, 1.300,00 no campo [**Valor**] e 300,00 no campo [**Desconto** ], o sistema subtrairá, automaticamente, 300,00 de 1.300,00, exibindo o valor líquido de 1.000,00.

![](/images/2019/09/DevolucaoAdiantamento.png)

![](/images/2021/09/LogoGesti.png) 2019055107
