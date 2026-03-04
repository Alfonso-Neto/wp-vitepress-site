---
title: Totali Commerce – Cadastrar Conta de Convênio a Receber
date: '2019-08-06'
description: Totali Commerce | Cadastro de conta de convênio a receber.
categories:
- Sem categoria
tags:
- Convênios
slug: totali-commerce-cadastrar-conta-de-convenio-a-receber
featured_image: ''
---

**Totali Commerce**| Cadastro de **conta de convênio a receber**.

# **Configuração**

## **EME4**

| Deve-se cadastrar Conta de Convênio a Receber, possuir identificação com papel relacionamento [ ***Convênio CRE*** ] e clientes vinculados ao convênio.

### **Pessoa Jurídica/Física**

Elementos Fundamentais > Relacionamentos > Pessoa Jurídica/Física

Marcar na identificação o Papel Relacionamento [ ***Convênio Recebimento*** ].

Desta forma será habilitado [ ***Convênio Recebimento*** ] onde deverão ser informados os clientes vinculados ao convênio.

| Os conveniados/convênios precisam possuir, obrigatoriamente, CPF/CNPJ para que a integração das vendas seja feita.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/CadastroConvenio.png)

### **Contas Convênio Receber**

Elementos Fundamentais > Estrutura Interna > Contas de Tesouraria > Contas Convênio Receber

**Convênio Receber:** informar o convênio recém cadastrado;

**Tipo de Conta Tesouraria:** informar Conta Convênio a Receber;

**Filial:** informar a filial do convênio;

**Descrição:** informar descrição da conta.

| O varejo irá enviar apenas o CPF/CNPJ da identificação informada no campo [ ***Convênio Receber*** ] para localizar a conta do convênio.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/CadastroContaConvenio.png)

### **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais/Cupom Fiscal

Na aba [ ***Liquidação***] marcar [***Liquidação Convênio CRE*** ] e inserir a conta do convênio.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/CadastroTipoDocumentoConvenio.png)

## **Varejo/ttConfig**

### **Conta Corrente**

Parceiros > Conta Corrente

Cadastrar registro [ ***Convênio CRE*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/ConvenioCRE.png)

### **Cadastro**

Principal > Parceiro > Cadastro

Localizar o cliente do convênio através do botão [ ***Busca*** ] e dar duplo-clique para carregá-lo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/ClienteConvenio.png)

Nas abas [ ***Financeiro***], [***Geral***] informar [***Vinculado a*** ] com a empresa do cliente conveniado.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/ClienteConvenio2.png)

Acessar a aba [ ***Conta Corrente***], inserir um registro informando conta corrente [***Convênio CRE***] e [***Limite*** ].

O campo [ ***Saldo*** ] será informado a partir das compras. No exemplo abaixo está superior ao limite e, neste caso, ocorrerá somente se o usuário que possuir permissão de vender acima do limite já utilizado.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/ClienteConvenio3.png)
