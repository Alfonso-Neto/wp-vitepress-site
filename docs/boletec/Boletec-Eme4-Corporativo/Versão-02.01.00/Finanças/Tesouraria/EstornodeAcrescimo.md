# Estorno de Acréscimo

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite efetuar o estorno de um registro de acréscimo de valor saldo. Com isso surgiu a necessidade de implementação de novo caso de uso Registrar Estorno Acréscimo Valor Saldo CRE.

## Onde faz?

1. 1. Acessar o menu Financeiro > Receitas > Manutenção Duplicatas Receitas > Registrar Estorno Acréscimo Valor Saldo CRE.

## Como faz?

1. 2. Implementado caso de uso para estornar os Acréscimos Valor Saldo CRE.

Será apresentada a tela:

![](images/NewItem736.png)

Tela Estornos Acréscimo Valor Parcela CRE.

## Onde faz?

1. 3. Acessar o menu Financeiro > Receitas > Manutenção Duplicatas Receitas > Registrar Acréscimo Valor Saldo CRE.

## Como faz?

1. 4. Para conseguir efetuar o estorno do valor do acréscimo anteriormente, foi criado o campo Valor Acréscimo Saldo. Este campo será incrementado com o valor do acréscimo registrado para a parcela.

Será apresentada a tela:

![](images/NewItem738.png)

Tela Acréscimos Valor Parcela CRE.

## Nota

Ao entrar no caso de uso Registrar Estorno Acréscimo Valor Saldo CRE, serão filtradas somente Parcelas CRE que contenham Valor de Acréscimo Saldo preenchidas e com Saldo Valor maiores que 0. Ao efetuar o estorno do valor acréscimo, será diminuído o valor estornado do campo Valor Acréscimo Saldo da Parcela.
