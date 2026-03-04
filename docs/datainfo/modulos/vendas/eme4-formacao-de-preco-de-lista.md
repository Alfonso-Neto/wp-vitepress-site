---
title: EME4 – Vendas – Formação de Preço de Lista
date: '2023-12-26'
description: O processo de formação de preço nada mais é do que a análise realizada
  para definir qual será o valor cobrado por determinado produto ou serviço oferecido,
  levando em consideração alguns fatores, como custos, margem de lucro, despesas fixas
  e variáveis, dentre outros elementos.
categories:
- EME4 Vendas
tags:
- Preço Lista
slug: eme4-formacao-de-preco-de-lista
featured_image: ''
---

O **processo de formação de preço** nada mais é do que a análise realizada para definir qual será o valor cobrado por determinado produto ou serviço oferecido, levando em consideração alguns fatores, como custos, margem de lucro, despesas fixas e variáveis, dentre outros elementos.

# Configurações

O primeiro passo é registrar a ***Tabela de Variáveis***, a mesma facilita a manutenção dos índices para formação de preço de venda.
As variáveis que utilizamos foram:

1_TXCambio           5
2_TXNacionalizacao   1,25
3_TXImposto      0,7875
4_TXComercializacao 1,25
5_TXAMVABenif    1,5
6_TXConsFinal    0,35

Para esta configuração acesse os passos abaixo:

**Caminho:** *Vendas > Administração de Preços > Formação Preços > Tabela de Variáveis p/Formação de Preço*

![](/images/2023/12/Preco-Lista1.png)

![](/images/2023/12/Preco-Lista2.png)

Seguindo os passos que foram aplicados, **Registre uma Lista de Preços com Formação de Preços.Caminho:** *Vendas > Administração de Preços > Formação Preços > Registrar Lista de Preços com Formação Preços, clique no incluir (+), e inclua os itens que serão registrados nesta mesma lista.
![](/images/2023/12/Preco-Lista3.png)*

![](/images/2023/12/Preco-Lista4.png)

## **Configurar Parâmetros Formação Preço**

**Caminho:** *Vendas > Administração de Preços > Formação Preços > Configurar Parâmetros Formação Preço, informe o fornecedor na Tabela Preço Fornecedor, posteriormente no grid abaixo informe os Índices Grupos Produtos, selecione a lista criada no passo anterior.*

![](/images/2023/12/Preco-Lista5.png)

![](/images/2023/12/Preco-Lista6.png)

**A fórmula informada acima foi criada com base nas variáveis, porém, a mesma deve ser analisada.**(((((([PrecoFornecedorLista]*[1_TXCambio])*[4_TXComercializacao])/[3_TXImposto])*[2_TXNacionalizacao])*[5_TXAMVABenif])/[6_TXConsFinal])

## **Forme um Preço Venda Lista**

**Caminho:** *Vendas > Administração de Preços > Formação Preços > Formar Preços Venda Lista, informe a lista de preço, selecione os itens com um ctrl + clique, e **Formar Preços
![](/images/2023/12/Preco-Lista7.png)***

![](/images/2023/12/Preco-Lista8.png)

# Rotina Lista de Preço Após as Configurações

**Registre uma Lista de Preço**, só lembre que ele precisa ter um preço de custo registrado.
(Em nossas simulações, nós importamos a lista de Preço de Fornecedor, vamos mostrar o layout utilizado, em um tópico)
**Caminho:** *Vendas > Administração de Preços > Formação Preço > Registrar Lista de Preços com Formação Preço
No grid de Preços Produtos informe o **Item Tabela
![](/images/2023/12/Preco-Lista9.png)***

* Caso forme preço sem ter uma base de cálculo estabelecida, o sistema irá apresentar a mensagem abaixo.
![](/images/2023/12/Preco-lista10.png)*

* Após a importação da planilha de custos do fornecedor.
![](/images/2023/12/Preco-Lista11.png)*

# Importar lista de preços

Utilizando a importação de uma planilha (configurada em um layout padrão da EME4), para registro de preços de fornecedor.

Utilizamos o layout abaixo para montar o arquivo de importação.
![](/images/2023/12/Preco-Lista12-1.png)

**Caminho:** *Compras > Manutenção Produtos/Serviços > Importar Lista de Preços de Fornecedor, salve o txt em um diretório.
![](/images/2023/12/Preco-Lista13.png)*

![](/images/2023/12/Preco-Lista14.png)

Podemos consultar o resultado da importação da planilha em:

**Caminho:** *Compras > Manutenção Produtos/Serviços > Manter Tabela de Preço Fornecedores
![](/images/2023/12/Preco-Lista15.png)*

# Rotina Lista de Preço – Para Itens Composição

A parte de configuração inicial é a mesma do preço de venda.
O que irá modificar é a fórmula considerada para cálculo, e como temos valor de serviço para este produto acabado, vamos precisar ter o valor cadastrado nos produtos para que seja possível realizar o cálculo.

![](/images/2023/12/Preco-Lista16.png)

Para teste utilizamos a fórmula abaixo:

((((([SomaPrecoCompTabFornec]+[SomaQtdeServComp])*[4_TXComercializacao])/[3_TXImposto])*[5_TXAMVABenif])/[6_TXConsFinal])

![](/images/2023/12/Preco-Lista17.png)
