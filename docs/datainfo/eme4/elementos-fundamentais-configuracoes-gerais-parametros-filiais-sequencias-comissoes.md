---
title: EME4 – Elementos Fundamentais – Configurações Gerais – Parâmetros
  Filiais – Sequências Comissões
date: '2019-08-29'
description: Configuração de sequências de comissões e apresentação de exemplos de
  tipos de comissão/vendas.
categories:
- EME4
- EME4 Elementos Fundamentais
- EME4 Vendas
tags:
- Comissões
slug: elementos-fundamentais-configuracoes-gerais-parametros-filiais-sequencias-comissoes
featured_image: ''
---

Configuração de **sequências de comissões** e apresentação de exemplos de tipos de comissão/vendas.

# **Configuração**

## **Parâmetros Filiais**

Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais

| Ao efetuar a edição/alteração dos parâmetros das filiais é necessário **fechar e abrir novamente o ERP EME4** para que as novas configurações passem a vigorar.

Clicar em [ ***Vendas***], [***Documento Vendas*** ].

Na tela [ ***Parâmetro Documento Vendas***], clicar na aba [***Sequências Comissões***].

**Sequência**: sequência/ordem em que a comissão deve ser calculada e concedida ao tipo de vendedor;

**Tipo**: item que será utilizado como base para que a comissão seja concedida;

**Tipo Vendedor**: tipo de vendedor que receberá a comissão.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo.png)

| A sequência define a **ordem em que os requisitos para cálculo da comissão devem ser verificados**.

Caso a sequência 1 verificada tenha o seu requisito atingido, a comissão é calculada conforme o requisito (nos exemplos abaixo, sequência 1 =  Produto Cliente).

Caso o requisito não seja atendido, a verificação continua, passando-se para a sequência 2 – e assim sucessivamente – até que o requisito seja atingido ou todas as sequências sejam verificadas.

![](/images/2019/08/Comissoes_Parametros_Filiais-1024x689.png)

| Os exemplos abaixo mostram a utilização dos tipos de comissão **Produto Cliente**, **Cliente Representante, Cliente,Produto Representante,Produto** e **Representante** (Vendas > Manutenção Comercial > Definir Tabelas Comissões).

# **Tipos de Comissão/Exemplos de Vendas**

## **Venda Produto Cliente**

Grupo de Produtos: **Tinta**
Produto: **Tinta Acrílica**
Cliente: **Distribuidora Nacional**
Representante: **Antonio **Tabela Comissão:** COM2020**

Sequência 1 (Produto Cliente):
O cliente **Distribuidora Nacional** possui o produto **Tinta Acrílica**?
Sim. Será concedida a comissão de 2,5% ao representante Antonio.

![](/images/2019/08/Comissoes_Tipo_ProdutoCliente-1.png)

Sequência 1 (Representante):
O representante **Antonio**está realizando a venda?
Sim. Será concedida a comissão de 1,5% ao supervisor Lisete.

| No exemplo acima, para que o supervisor Lisete receba a comissão da venda realizada pelo representante Antonio, é necessário que ambos estejam associados em **Elementos Fundamentais > Relacionamentos > Representantes**.

![](/images/2019/08/Comissoes_Representante_Supervisor-1.png)

## **Venda Cliente Representante**

Grupo de Produtos: **Tinta**
Produto: **Tinta Látex**
Cliente: **Distribuidora Nacional**
Representante: **Antonio **Tabela Comissão:** COM2020**

Sequência 1 (Produto Cliente):
O cliente **Distribuidora Nacional** possui o produto **Tinta Látex**?
Não. Verifica a próxima sequência.

![](/images/2019/08/Comissoes_Tipo_ProdutoCliente2-1.png)

Sequência 2 (Cliente Representante):
O representante **Antonio **possui o cliente** Distribuidora Nacional**?
Sim. Será concedida a comissão de 10% ao representante Antonio.

![](/images/2019/08/Comissoes_Tipo_ClienteRepresentante-1.png)

## **Venda Cliente**

Grupo de Produtos: **Tinta**
Produto: **Tinta Látex**
Cliente: **Comercial Oliveira**
Representante: **Antonio **Tabela Comissão:** COM2020**

Sequência 1 (Produto Cliente):
O cliente **Distribuidora Nacional** possui o produto **Tinta Látex**?
Não. Verifica a próxima sequência.

![](/images/2019/08/Comissoes_Tipo_ProdutoCliente2-1-1.png)

Sequência 2 (Cliente Representante):
O representante **Antonio **possui o cliente** Comercial Oliveira**?
Não. Verifica a próxima sequência.

![](/images/2019/08/Comissoes_Tipo_ClienteRepresentante2-1.png)

Sequência 3 (Cliente):
O cliente **Comercial Oliveira** possui comissão?
Sim. Será concedida a comissão de 3% ao representante Antonio.

![](/images/2019/08/Comissoes_Tipo_Cliente-1.png)

## **Venda Produto Representante**

Grupo de Produtos: **Material de Expediente**
Produto: **Papel A4**
Cliente: **Atacadão da XV**
Representante: **Antonio **Tabela Comissão:** COM2020**

| Cliente **Atacadão da XV** não está associado a nenhuma tabela de comissão ativa.

Sequência 1 (Produto Cliente):
O cliente **Atacadão da XV **possui o produto** Papel A4**?
Não. Verifica a próxima sequência.

Sequência 2 (Cliente Representante):
O representante **Antonio**possui o cliente**Atacadão da XV**?
Não. Verifica a próxima sequência.

![](/images/2019/08/Comissoes_Tipo_ClienteRepresentante2-1-1.png)

Sequência 3 (Cliente):
O cliente **Atacadão da XV ** está associado à tabela de comissão** COM2020**?
Não. Verifica a próxima sequência.

Sequência 4 (Produto Representante):
O representante **Antonio **possui o produto** Papel A4**?
Sim. Será concedida a comissão de 0,75% ao representante Antonio.

![](/images/2019/08/Comissoes_Tipo_ProdutoRepresentante-1.png)

## **Venda Produto**

Grupo de Produtos: **Bonecas**
Produto: **Boneca Suzy**
Cliente: **Atacadão da XV**
Representante: **Antonio **Tabela Comissão:** COM2020**

| Cliente **Atacadão da XV** não está associado a nenhuma tabela de comissão.

Sequência 1 (Produto Cliente):
O cliente **Atacadão da XV **possui o produto** Boneca Suzy**?
Não. Verifica a próxima sequência.

Sequência 2 (Cliente Representante):
O representante **Antonio**possui o cliente **Atacadão da XV**?
Não. Verifica a próxima sequência.

Sequência 3 (Cliente):
O cliente **Atacadão da XV ** está associado à tabela de comissão** COM2020**?
Não. Verifica a próxima sequência.

Sequência 4 (Produto Representante):
O representante **Antonio **possui o produtoBoneca Suzy?
Não. Verifica a próxima sequência.

![](/images/2019/08/Comissoes_Tipo_ProdutoRepresentante2-1.png)

Sequência 5 (Produto):
O produto **Boneca Suzy ** está associada à tabela de comissãoCOM2020**?**
Sim. Será concedida a comissão de 4% ao representante Antonio.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_Produto.png)

## **Venda Representante**

Grupo de Produtos: **Bonecas**
Produto: **Boneca Baby Alive**
Cliente: **Atacadão da XV**
Representante: **Antonio **Tabela Comissão:** COM2020**

| Cliente **Atacadão da XV ** e produto** Boneca Baby Alive** não estão associados a nenhuma tabela de comissão.

Sequência 1 (Produto Cliente):
O cliente **Atacadão da XV **possui o produto** Boneca Baby Alive**?
Não. Verifica a próxima sequência.

Sequência 2 (Cliente Representante):
O representante **Antonio**possui o cliente **Atacadão da XV**?
Não. Verifica a próxima sequência.

Sequência 3 (Cliente):
O cliente **Atacadão da XV ** está associado à tabela de comissão** COM2020**?
Não. Verifica a próxima sequência.

Sequência 4 (Produto Representante):
O representante **Antonio **possui o produtoBoneca Baby Alive?
Não. Verifica a próxima sequência.

![](/images/2019/08/Comissoes_Tipo_ProdutoRepresentante2-1-1.png)

Sequência 5 (Produto):
O produto **Boneca Baby Alive **está associada à tabela de comissão** COM2020**?
Não. Verifica a próxima sequência.

Sequência 6 (Representante):
O representante **Antonio** possui comissão?
Sim. Será concedida a comissão de 5% ao representante Antonio.

![](/images/2019/08/Comissoes_Tipo_Representante-1.png)

# **Outros Tipos de Comissão**

| Os exemplos, abaixo, mostram a **utilização de outros tipos de comissão **. Lembrando que, para que a comissão seja concedida, o tipo de comissão deve estar previamente configurado em [***Vendas***], [***Documento Vendas***], tela [***Parâmetro Documento Vendas*** ], aba [***Sequências Comissões*** ].

Considerando o exemplo com as sequências abaixo, para que seja concedida a comissão pela Alíquota ICMS, a venda não deve atender os requisitos das sequências 1 a 6 e atender o requisito da sequência 7.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Parametros_Filiais_Sequencias.png)

## **Alíquota ICMS**

A alíquota ICMS em **Vendas > Pedidos Vendas > Registrar Pedidos Vendas (1)** é igual a alíquota ICMS em **Vendas > Manutenção Comercial > Definir Tabelas Comissões(2)**?
Sim. Será concedida a comissão de 3,5% ao representante.

(1)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_Aliquota_ICMS2.png)

(2)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_Aliquota_ICMS1.png)

## **Família Grupo**

O produto Tinta Esmalte em Vendas > Pedidos Vendas > Registrar Pedidos Venda**s (1)**pertence a família grupo Tintas em ** Vendas > Manutenção Comercial > Definir Tabelas Comissões (2)**?
Sim. Será concedida a comissão de 5,0% ao representante.

(1)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_FamiliaGrupo2.png)

(2)
![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_FamiliaGrupo1.png)

## **Família Grupo Cliente**

O produto Tinta Esmalte em **Vendas > Pedidos Vendas > Registrar Pedidos Vendas (1)** pertence a família grupo Tintas e a família grupo Tintas está associada ao cliente Distribuidora Nacional em **Vendas > Manutenção Comercial > Definir Tabelas Comissões (2)**?
Sim. Será concedida a comissão de 1,5% ao representante Silvana.

(1)
![](/images/2019/08/Comissoes_Tipo_FamiliaGrupoCliente2-1.png)

(2)
![](/images/2019/08/Comissoes_Tipo_FamiliaGrupoCliente1-1.png)

## **Família Grupo Representante**

O produto Tinta Esmalte em **Vendas > Pedidos Vendas > Registrar Pedidos Vendas (1)** pertence a família grupo Tintas e a família grupo Tintas está associada ao representante Antonio em **Vendas > Manutenção Comercial > Definir Tabelas Comissões (2)**?
Sim. Será concedida a comissão de 2,5% ao representante Antonio.

(1)
![](/images/2019/08/Comissoes_Tipo_FamiliaGrupoRepresentante2-2.png)

(2)
![](/images/2019/08/Comissoes_Tipo_FamiliaGrupoRepresentante1-1.png)

## **Família Grupo Serviço Cliente**

![](/images/2019/08/Comissoes_Tipo_FamiliaGrupoServicoCliente-1.png)

## **Família Grupo Serviço Representante**

![](/images/2019/08/Comissoes_Tipo_FamiliaGrupoServicoRepresentante-1.png)

## **Serviço**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_Servicos.png)

## **Serviço Cliente**

![](/images/2019/08/Comissoes_Tipo_ServicoCliente-1.png)

## **Serviço Representante**

![](/images/2019/08/Comissoes_Tipo_ServicoRepresentante-1.png)

## **Tabela Preço**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Tipo_TabelaPrecos.png)

## **Tabela Preço Produto Representante**

![](/images/2019/08/Comissoes_Tipo_TabelaPrecoProdutoRepresentante-1.png)
