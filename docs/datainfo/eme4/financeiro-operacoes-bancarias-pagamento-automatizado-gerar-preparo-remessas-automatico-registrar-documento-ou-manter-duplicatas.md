---
title: EME4 – Financeiro – Operações Bancárias – Pagamento Automatizado
  – Gerar Preparo Remessas Automático – Registrar Documento ou Manter
  Duplicatas
date: '2019-05-06'
description: EME4 – Versão 04.03.00 | Geração automática da remessa de pagamento
  automatizado.
categories:
- EME4
- EME4 Financeiro
tags:
- Pagamentos
- PreparosRemessas
- Remessas
slug: financeiro-operacoes-bancarias-pagamento-automatizado-gerar-preparo-remessas-automatico-registrar-documento-ou-manter-duplicatas
featured_image: ''
---

**EME4 – Versão 04.03.00**| Geração automática da **remessa de pagamento automatizado**.

| Recurso disponível para os bancos (Itaú, Daycoval, Sicoob, Santander, Safra, Bradesco, do Brasil, Caixa Econômica e HSBC).

| Banco(s) Homologado(s): **Bradesco**.

| Caso seu banco não esteja homologado, solicite a homologação ao Suporte EME4.

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Na aba [ ***Cobrança/Pagamento Aut.***] marcar [***Habilitar Preparo Remessa Pagamento Automático***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/paramEmprFinanPagtoAutomatizadoaut.png)

## **Configurar Informações Bancárias**

Financeiro > Operações Bancárias > Configurar Informações Bancárias

Informar o banco que se deseja configurar a remessa automática.

Nas abas [ ***Nosso Número***], [***Pagamento Automatizado***] selecionar [***Layout Padrão Pagamento*** ].

Informar [ ***Forma Pagto. Próprio Banco***], [ ***Forma Pagto. Concessionária***], [ ***Forma Pagto. Outros Bancos***] e [***Forma Pagto. Público*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/confInfoBancPagtoautotizado.png)

Esta configuração efetuará a atualização das formas de pagamento das parcelas de acordo com **linha digitável das parcelas** e **banco** selecionados para remessa.

Para linhas digitáveis **47 posições** verificada a compatibilidade entre o banco da parcela e o banco selecionado para geração da remessa, atualizando a parcela com a forma de pagamento cadastrada no campo [***Forma Pagto. Próprio banco***] ou  [ ***Forma Pagto. Outros Bancos*** ].

No exemplo acima é feita a remessa para o Bradesco, todas as parcelas onde a linha digitável inicia com [237] assumirão a configuração Forma Pagto. Próprio Banco = Transferência/DOC. O restante assumirá Forma Pagto. Outros Bancos = Boleto – Outros bancos.

Para linhas digitáveis **48 posições** verificado o padrão documento da parcela, ou seja, caso seja [***Despesa Pública*** ] será utilizada Forma de Pagto. Público e o restante Forma Pagto. Concessionária, portanto, os pagamentos de concessionárias (água, luz, telefone etc.) devem ser lançados como Despesas  de Fornecedores/Notas Fiscais de Compras.

As atribuições da forma de pagamento automática somente serão efetuadas na geração da remessa, pois somente nesse momento é possível identificar o banco a ser pago para então fazer a classificação correta.

É necessário configurar os parâmetros  de envio de remessa para cada forma de pagamento. Os parâmetros apresentados na configuração serão de acordo com o banco, sendo as opções as mesmas exibidas no preparo manual de remessa.

Poderão ser configuradas várias formas de pagamento, inclusive as que não possuem linha digitável como, por exemplo, Depósito para Fornecedores.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/confInfoBancPagtoautotizado1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/confInfoBancPagtoautotizado2.png)

# **Utilização**

A Remessa de Pagamento Automatizada pode ser feita de duas formas: ao **registrar documento** ou **manter duplicatas**.

## **Registrar Documento**

Na aba [ ***Parcelamento*** ], editar a parcela.

Na aba [ ***Geral***] informar [***Forma Pagamento*** ].

| Preencher apenas para parcelas que não possuírem linha digitável, uma vez que as que possuírem linha digitável serão atualizadas na geração da remessa,

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/parcelaDocumento1.png)

Na aba [ ***Informações Banco***] informar [***Linha Digitável*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/05/parcelaDocumento2.png)

Tratamentos feitos na digitação da linha digitável:

- Preenchimento da data de vencimento, valor da parcela e banco de acordo com linha digitável;
- No caso de linha digitável pública ou concessionária (48 posições) será preenchido apenas o valor da parcela;
- Na confirmação da parcela documento, caso a data de vencimento ou valor estiverem diferentes da linha, é apresentada mensagem de confirmação ao usuário, questionando se deseja realmente efetuar esta alteração.

## **Manter Duplicatas**

Financeiro > Despesas > Manutenção Duplicata Despesas > Manter Duplicatas

Ao preencher a linha digitável, caso o valor da linha digitável seja diferente do **valor do título**, o sistema questiona sobre a diferença de valores e adicionando-a, automaticamente, como desconto ou despesa bancária.

Além disso, é feito tratamento de alteração de **data de vencimento**, solicitando ao usuário se deseja assumir o vencimento título de acordo com a linha digitável, porém  somente quando a linha digitável tiver 47 posições.

![](/images/2019/05/ManterDuplicatas2-1.png)

## **Gerar Preparo Remessa Automático**

Financeiro > Operações Bancárias > Pagamento Automatizado > Gerar Preparo Remessa Automático

A tela irá listar títulos com saldo maior do zero (abertos/parciais), que ainda não foram enviados ao banco e efetivados (não lista previsões).

Selecionar os títulos que deseja enviar para o banco e [ ***Gerar Remessa*** ].

Selecionar [ ***Conta Bancária***] e informar [***Data Efetivação Pag.***]. Nesse momento que será feita a atualização da [***Forma de Pagamento*** ] para os títulos com linha digitável.

![](/images/2019/05/prepararRemessa-1.png)

## **Preparar Remessa**

Financeiro > Operações Bancárias > Pagamento Automatizado > Preparar Remessa

A coluna [ ***Descrição***] será Preparo Remessa Automático e o [***Preparo Automático*** ] estará marcado.

![](/images/2019/05/preparemessagrid-1.png)

Ao editar o registro, [ ***Layout Pagamento*** ] é selecionado de acordo com a configuração.

![](/images/2019/05/preparemessa-1.png)
