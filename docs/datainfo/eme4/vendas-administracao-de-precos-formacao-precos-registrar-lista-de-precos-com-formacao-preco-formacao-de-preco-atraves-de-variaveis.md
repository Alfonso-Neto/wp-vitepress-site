---
title: EME4 – Vendas – Administração de Preços – Formação Preços
  – Registrar Lista de Preços com Formação Preço – Formação de Preço através
  de Variáveis
date: '2020-12-09'
description: EME4 – Versão 05.05.00 | Formação de preços de vendas através de
  variáveis como, por exemplo, % desconto preço tabela fornecedor, soma de preços
  e soma de quantidade dos serviços das composições.
categories:
- EME4
tags:
- FormaçãoPreçosVenda
- Preços
- Variáveis
slug: vendas-administracao-de-precos-formacao-precos-registrar-lista-de-precos-com-formacao-preco-formacao-de-preco-atraves-de-variaveis
featured_image: ''
---

**EME4 – Versão 05.05.00**| Formação de **preços de vendas** através de variáveis como, por exemplo, % desconto preço tabela fornecedor, soma de preços e soma de quantidade dos serviços das composições.

# **Configuração**

## **Tabela de Variáveis p/ Formação de Preço**

Vendas > Administração de Preços > Formação Preços > Tabela de Variáveis p/ Formação de Preço

A tabela de variáveis visa facilitar a manutenção dos índices para formação de preço de venda.

Exemplo: **% Comissão Representante Supervisor** independe do produto ou grupo do produto, diferente de outras informações como, por exemplo,**imposto** que pode variar conforme “n” situações.

Nesse caso, então, pode-se cadastrar uma variável com um **valor fixo** (que, no entanto, em caso de necessidade, pode ser facilmente alterado).

A [ ***Identificação***], em cinza, será mostrada de forma automática de acordo com o campo [***Descrição*** ].

O [ ***Valor*** ], por sua vez, deve ser diferente de “0” (zero).

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Variaveis.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/Variaveis2.png)

## **Configurar Parâmetros Formação Preço**

Vendas > Administração de Preços > Formação Preço > Configurar Parâmetros Formação Preço

A formação do preço de venda depende, necessariamente, que seja selecionado [ ***Tipo Fórmula***] =**Fórmula.**

Na aba [ ***Fórmula*** ],  por sua vez, é necessário informar as variáveis necessárias ao cálculo do preço de venda.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/ConfFormacaoPrecoVenda.png)

Variáveis para cálculo do preço:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/NovasVariaveis.png)

***% Desconto preço tabela fornecedor:*** na importação da lista de fornecedor foi criado campo de desconto onde será informado o desconto praticado pelo fornecedor.

***Soma de preço das composições pela tabela de fornecedor:*** esta variável irá 1) verificar se o produto em questão é um produto produzido, 2) considerar todas as suas composições ativas e preços conforme tabela do fornecedor e 3) efetuar a soma dos valores. O valor será do primeiro fornecedor encontrado, caso o mesmo produto possua mais de um fornecedor.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/composicaoProduto.png)

| Atenção ao **índice financeiro **, pois se o mesmo for diferente de Real, o valor “Preço Produto” será “convertido” para Real. Para isso é necessário que esteja cadastrado índice financeiro com o tipo de variação [***Período***] ou [**Sem Variação** ]. O sistema considerará a cotação mais recente.

***Soma de Qtde dos serviços composições***: esta variável irá somar o custo total  dos serviços composições do produto produzido.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/servicocomposicao.png)

# **Utilização**

## **Registrar Lista de Preços com Formação Preço**

Vendas > Administração de Preços > Formação Preços > Registrar Lista de Preços com Formação Preço

É necessário que exista, ou seja registrada, uma lista de preços para uso na formação de preço de venda com a opção [ ***Permite Formação Preço*** ] marcada.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/ListaPrecoFormacao.png)

## **Formar Preços Venda Lista**

Vendas > Administração de Preços > Formação Preços > Formar Preços Venda Lista

Disponíveis **telas de detalhes** conforme já constam em [***Registrar Lista de Preços com Formação Preço*** ], facilitando a visualização dos valores gerados:

**Preços Produtos:**itens de tabela de preço do item, sendo o campo [***Preço*** ] gerado pela formação do item;

**Base Formação Preço:**campos utilizados para formação do preço de venda, sendo [***Fórmula***] (fórmula utilizada para geração do novo preço) e [***Fórmula Interpretada*** ] (valores utilizados em cada variável da formula).

![](/images/2020/12/formacaoPrecoVenda-1-1.png)

## **Manutenção Produtos/Serviços**

### **Importar Lista de Preços Fornecedor**

Compras > Manutenção Produtos/Serviços > Importar Lista de Preços Fornecedor

Adicionado [ ***% Desconto*** ] no leiaute de importação Lista Preço Fornecedor.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/layout.png)

| Para **fornecedores do exterior**, no lugar de CPF/CNPJ deverá ser preenchido o código do fornecedor, para localização do mesmo.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/ListaFornedorExterior.png)

Informar todos os campos, exceto [ ***Fornecedor***] caso o parâmetro [***Importar Lista Preço Múltiplos Fornecedores*** ] esteja marcado.

![](/images/2020/12/impListaPreco-1.png)

### **Manter Tabela de Preços Fornecedores**

Compras > Manutenção Produtos / Serviços > Manter Tabela de Preços Fornecedores

Registro importado através do arquivo “.txt”.

![](/images/2020/12/tabelaFornececdor-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020092348
