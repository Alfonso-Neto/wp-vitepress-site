---
title: Totali PoS – Venda Consumidor Entrega – Pagamento no Retorno
date: '2021-04-29'
description: Totali PoS – Versão 15.1A | Geração de parcelas em vendas ao consumidor
  para entrega e pagamento no recebimento da mercadoria.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Entregas
- Parcelas
slug: totali-pos-venda-consumidor-entrega-pagamento-no-retorno
featured_image: ''
---

**Totali PoS – Versão 15.1A**| Geração de **parcelas** em vendas ao consumidor para entrega e pagamento no recebimento da mercadoria.

| Totali Commerce – Versão 6.1A

| Totali PoS – Versão 15.1A

# **Configuração**

## **Parceiro**

Totali Backoffice > Principal > Parceiro > Cadastro

É necessário fazer o cadastro de um cliente consumidor para entrega.

| Caso a base de dados esteja configurada para não aceitar cliente sem CPF/CNPJ, deve-se desativar a configuração de obrigatoriedade. Acessar o TTconfig > Outros > Ambiente > Parceiro > CPF/CPNJ Obrigatório. Após o cadastro é importante retornar a configuração.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/cadClinte_consumidorEntrega.png)

Para que possa ser gerado parcelas a esse cliente, sem que seja verificado limite de crédito e limite é necessário marcar o campo [ ***Não Sujeito a Restrição*** ] na aba Financeiro > Geral.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/CadCliente_naoSujeitoRetricao.png)

## **Cobrança**

TTConfig > Vendas > Cobrança

Para identificar as parcelas geradas para entrega e maior controle dos valores em aberto, é muito importante possuir uma cobrança  especifica.

Preencher os campos do cadastro que estão em amarelo que são obrigatórios.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/COBR_ENTREGA.png)

## **Outros – Ambiente**

TTConfig> Outros – Ambiente

Para  que o sistema permita fazer a operação de venda com parcelas a receber ao consumidor, é necessário informar qual o cliente Consumidor entrega.

Informar o cliente cadastrado no primeiro passo no campo [ **Cliente Consumidor Entrega** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/CONFClienteEntrega.png)

## **Tabela de Planos**

É necessário cadastrar o plano de pagamento para esta operação.

Em [ ***Tipo de Cobrança***] selecionar** ENTREGA.**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/PLANOEntrega01.png)

## **Recebimento Débito no Cartão de Crédito**

Para que possa ser feita a baixa das parcelas geradas na entrega, utilizando o meio de pagamento cartão, é necessário marcar [ ***Permite receber débitos de clientes com cartão de crédito no Totall POS?*** ] no Totali Web.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/PERMITE_RECEBER_DEBITOS_CARTAO.png)

## **Número Máximo de Parcelas**

Definir o número máximo de parcelas para baixa de débitos  no cartão de crédito.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/NroMaximoParcelaCartao.png)

# **Utilização**

## **Venda para Cliente Entrega**

Registrar uma venda selecionando o cliente consumidor entrega.

Após informar os itens, a venda deve ser finalizada como [ ***Carnê*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Venda_Entrega_Pagto-Futuro.gif)

## **Recebimento do Débito**

No retorno do entregador à empresa, se efetua a baixa das parcelas referente a entrega, podendo ser liquidada em dinheiro, cartão, cheque etc.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Recebimento_Venda_entrega.gif)
