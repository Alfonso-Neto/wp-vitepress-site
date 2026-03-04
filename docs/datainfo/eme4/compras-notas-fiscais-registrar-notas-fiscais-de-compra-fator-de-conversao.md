---
title: EME4 – Compras – Notas Fiscais – Registrar Notas Fiscais
  de Compra – Fator de Conversão
date: '2020-07-20'
description: EME4 – Versão 05.03.00 | Registro de Notas Fiscais de Compra permite
  informar fator de conversão da unidade de compra para unidade de estoque.
categories:
- EME4
- EME4 Compras
tags:
- FatorConversão
- MovimentaçãoEstoque
slug: compras-notas-fiscais-registrar-notas-fiscais-de-compra-fator-de-conversao
featured_image: ''
---

**EME4 – Versão 05.03.00**| Registro de Notas Fiscais de Compra permite informar **fator de conversão** da unidade de compra para unidade de estoque.

# **Configuração**

## **Tipos de Documento**

Elementos Fundamentais > Tipos de Documento > Compras

Nas abas [ ***Partes  Documento***], [***Item Produto***], [***Geral***] clicar em [***Mostra Qtde Para Estoque***] e [***Solicitar/Cadastrar Fator de Conversão*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/tipoDocumento-1.png)

# **Utilização**

## **Registrar Notas Fiscais de Compra**

Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

Na aba [ ***Item Produto***], clicar em [***Ações***], [***Calcular Quantidade de Estoque (F4)*** ].

Na grid será mostrado o campo [ ***Fator para Estoque*** ].

1. O sistema verificará se o produto possui mais de uma unidade de medida;

2. Caso exista mais de uma unidade de medida, será verificada se a unidade informada na Nota Fiscal de Compra possui fator de conversão para a unidade de estocagem cadastrada no produto;

3. Caso não exista fator de conversão para a unidade de estocagem cadastrada no produto será verificada se existe uma unidade universal e se existe fator de conversão cadastrado na unidade de compra x unidade de estocagem.

4. Caso não exista fator de conversão cadastrado na unidade de compra x unidade de estocagem, o campo [ ***Fator Para Estoque*** ] ficará com zero, sendo possível informar a quantidade.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/CalcularQuantidadeEstoque.png)

No exemplo, acima, o cálculo utilizado no campo [ ***Fator Para Estoque*** ] é  1 pacote/quantidade de unidades no pacote.

1 pacote/15 unidades no pacote = 0,066667.

| Número máximo de casas decimais de [ ***Fator Para Estoque*** ] = 6.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/QtdadeEstoque.png)

Após a gravação da Nota Fiscal de Compra, se nas abas [ ***Produtos***], [***Unidades*** ] não houver fator de conversão, será cadastrado o fator de conversão a fim de facilitar a próxima entrada do produto.

## **Famílias Produto**

Elementos Fundamentais > Produtos > Famílias Produto

Exemplo de fator de conversão em [ ***Famílias Produtos***] , abas [**Produtos**], [**Unidades** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/cadastro_produto.png)

## **Consultar Ficha Movimentação Estoque**

Estoque > Consultar Ficha Movimentação Estoque

Em [ ***Consultar Ficha Movimentação Estoque*** ] tem-se a quantidade em unidades convertida.

| Como a divisão do pacote pela quantidade de unidades resulta em muitas casas decimais, a quantidade em unidades torna-se, portanto, um valor “quebrado”, sendo este um comportamento/processo padrão do EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/fichaMovEstoque.png)

![](/images/2021/03/Logo_Gest_2.png) 2020053013
