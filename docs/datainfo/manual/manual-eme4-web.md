---
title: Manual EME4 Web
date: '2019-01-10'
description: Manual EME4 Web.
categories:
- EME4 Web
- Manual
tags: []
slug: manual-eme4-web
featured_image: ''
---

Manual EME4 Web.

**| Pré-requisito**: possuir IP externo fixo, para uso fora da rede da empresa.

# **Configuração – ERP EME4**

## **Usuários**

Segurança > Usuários

Incluir/alterar usuário e no campo [ ***Tipo Usuário***] selecionar [ ***Comum/Web*** ] para que o usuário possa acessar o ERP EME4 e o EME4 Web.

Selecionar [ ***Web*** ] para que o usuário acesse somente o EME4 Web.

| Caso o usuário estiver marcado como administrador serão listados os pedidos de todos os representantes/clientes ativos.

| O usuário terá acesso para registrar documentos em todas as filiais constantes em seu cadastro.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_1.png)

## **Config. Web**

Elementos Fundamentais > Gerenciamento Web > Config. Web

Selecionar usuário com [ ***Tipo Usuário***] = [***Comum/Web***], configurado anteriormente, [***Representante***] e [***Tipo Docto Pedido Venda*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_2.png)

## **Configurar Dados Cliente**

Vendas > Manutenção Comercial > Configurar Dados Cliente

Na aba [ ***Parâmetros Cliente***], selecionar [***Representante Principal*** ] configurado anteriormente ao usuário EME4 Web.

| Somente os clientes para o qual o representante foi configurado serão apresentados no EME4 Web.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_3.png)

## **Parâmetros do Usuário**

Elementos Fundamentais > Configurações Gerais > Parâmetros do Usuário

Clicar nas abas [ ***Vendas***], [***Geral***], marcar [ ***Filtrar Item Tabela Preço Usuário*** ] e informar as tabelas e itens de tabelas de preço a serem visualizados pelo usuário EME4 Web.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_4.png)

| Opção disponível a partir do ERP EME4 – Versão 04.04.00

Incluir/editar o parâmetro do usuário, clicar na aba [ ***Almoxarifados***] e informar os almoxarifados/saldos de estoque a serem consultados pelo usuário EME4 Web. Na consulta será mostrada a soma do saldo do almoxarifados autorizados.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_5.png)

# **Utilização – EME4 Web**

## **Login**

Informar [ ***Usuário***] e [***Senha*** ] do usuário Web.

Ao efetuar o login no EME4 Web é apresentada a tela com as opções de menu [ ***Vendas***], [***Elementos Fundamentais***] e [***CRM*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_6.png)

## **Vendas**

### **Pedido de Venda/Cotação de Venda**

Vendas > Pedido de Venda/Cotação de Venda

Na grid são listados os pedidos cadastrados.

Para excluir, editar ou imprimir um pedido pode-se utilizar os botões da coluna [ ***Ações*** ].

Para incluir um pedido de venda basta clicar no botão [ ***Novo*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_7-1024x505.png)

Na aba [ ***Cabeçalho***] selecionar [***Data Emissão***], [***Previsão Entrega***], [***Previsão Faturamento***] e [***Cliente*** ].

No campo [ ***Digitação***] selecionar qual será o status do pedido após clicar em [***Confirmar*** ].

| O representante logado no EME4 Web pode visualizar somente os clientes que estão sob sua responsabilidade. Esta configuração é efetuada no ERP EME4 em ***Vendas > Manutenção Comercial***.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_8.png)

Ao selecionar [ ***Cliente*** ], caso a situação de crédito do cliente seja diferente de “normal”, será mostrada a mensagem:

| Opção disponível a partir do ERP EME4 – Versão 04.04.00.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_9.png)

Caso o tipo de documento esteja configurado para mostrar as informações auxiliares do cliente (em [ ***Tipos de Documento***],  abas [***Geral***], [***Geral***], campo [ ***Mostrar Inf. Auxiliar da Identificação*** ]) será apresentada a tela abaixo.

Em [ **Pessoa Física/Jurídica**], clicar na aba [***Informações***] para cadastrar a mensagem com o tipo [ ***Informações Auxiliares*** ].

| Opção disponível a partir do ERP EME4 – Versão 04.04.00.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_10.png)

Na aba [ ***Produtos***] selecionar [***Produto*** ].

É possível pesquisar um produto por uma parte de seu nome, código ou grupo digitando-se uma dessas informações na área destacada, abaixo, em amarelo.

Também é possível pesquisar utilizando partes do nome do produto e o caractere “%” entre as palavras (ex.: Anel%Biela, Anel%Biela%170).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_11.png)

Após selecionar o produto e informar os dados necessários clicar em [ ***Incluir*** ].

Para excluir/editar o item basta clicar nos botões que antecedem a coluna [ ***Código*** ] na grid.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_12_2.png)

Na aba [ ***Cond. Pgto***], selecionar [***Condição de Pagamento***] e [***Tipo de Cobrança***] e [***Gerar Parcelamento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_13-1024x457.png)

Clicar na aba [ ***Tributação*** ] para consultar os valores de tributação do pedido.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_14-1024x434.png)

Clicar na aba [ ***Dados de Entrega***] e selecionar [***Transportadora***], [***Local Entrega***], [***Tipo Frete***] e [***Frete Inf. Manual*** ].

Clicar na aba [ ***Outros Dados*** ] e informar dados complementares.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_15.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_16.png)

Ao clicar em [ ***Confirmar*** ] o pedido será listado na grid.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_17.png)

| Após clicar em [ ***Confirmar*** ], o pedido é integrado ao ERP EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_18.png)

#### **Cancelamento de Itens do Pedido de Venda**

Os itens de produtos cancelados parcial ou totalmente no EME4 são mostrados em vermelho na grid do EME4 Web.

Veja os exemplos:

Cancelamento total do item Conexão:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/EME4Web_PedidosItensCancelados1.png)

Estorno do Cancelamento do item Conexão:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/EME4Web_PedidosItensCancelados2.png)

Cancelamento total do item Conexão:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/EME4Web_PedidosItensCancelados3.png)

Cancelamento parcial do item Anel:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/EME4Web_PedidosItensCancelados4.png)

### **Consultar Histórico de Vendas por Clientes**

Vendas > Consultar Histórico de Vendas por Clientes

Selecionar [ ***Nome***] para consultar o histórico de vendas do cliente.

Na aba [ ***Produtos***], coluna [***NºDoc.***] é listado o número da Nota Fiscal do produto faturado.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_19-1024x685.png)

Ao clicar no botão [ **+**] são apresentadas** informações detalhadas sobre o produto ** e, ao final, [***Total***] e [***Total Docto***] considerando todos os pedidos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_20-1024x624.png)

### **Consultar Histórico Financeiro de Clientes**

Vendas > Consultar Histórico Financeiro de Clientes

Selecionar [ ***Nome***] para consultar o histórico financeiro do cliente.

Nas abas [ ***Parcelas***], [***Adiantamentos***] e [***Cheques*** ] são listadas informações referentes documento, situação e data das parcelas, adiantamentos e cheques.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_21-1024x684.png)

Ao clicar no botão [ **+**] são apresentadas** informações detalhadas sobre a parcela**.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_22-1024x686.png)

### **Consultar Saldo Preço Produtos Vendas**

Vendas > Consultar Saldo Preço Produtos Vendas

Selecionar [ ***Produto***] para consultar os saldos do produto físico e disponível para venda.

Na grid são listados os **preços** do produto para cada item da tabela de preços.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_23-1024x644.png)

## **Elementos Fundamentais**

### **Manter Cliente**

Elementos Fundamentais > Manter Cliente

Para incluir/editar um cliente, clicar no botão [ ***Novo***]/botão da coluna [***Ações*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_24-1024x422.png)

No intuito de garantir uma **maior agilidade no cadastro** através do EME4 Web são disponibilizados somente os campos realmente imprescindíveis para inclusão/edição do cliente.

Sendo assim, ao incluir/editar um cliente, as informações são integradas no ERP EME4, podendo ser complementadas, caso haja necessidade.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_25.png)

## **CRM**

### **Registrar Visitas**

CRM > Registrar Visitas

Em [ ***Conta CRM*** ] são apresentadas todas as contas em que o usuário logado consta como representante.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_26-1024x375.png)

Para incluir visitas selecionar [ ***Conta CRM***] e clicar no botão [***Novo*** ].

Para excluir/editar visitas clicar nos botões da coluna [ ***Ações***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_27-1024x358.png)

Informar [ ***Data***], [***Hora***], [***Objetivo***], [***Descrição Detalhada***] e [***Representante***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_28.png)

Ao [ ***Confirmar*** ] a visita será listada na grid do EME4 Web e também no ERP EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_29-1024x311.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_30.png)

### **Consultar Clientes Visitados**

CRM > Consultar Clientes Visitados

| Opção disponível a partir do ERP EME4 – Versão 04.04.00.

Clicar no botão [ **+**] para mostrar o painel com os filtros, informar, no mínimo, [***Período***] e [***Filtrar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_31.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/Manual_EME4_Web_32-1024x515.png)
