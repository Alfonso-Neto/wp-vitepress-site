# Venda para Lotes Vencidos

![](lib/NewItem2637.png)

## Introdução

Implementado parâmetro Permite Vender Lotes Vencido nos parâmetros empresa geral. Implementado para que esse parâmetro seja importado e utilizado também pelo MPDV.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como Faz?

1. 2. Quando esse parâmetro estiver marcado o sistema não fará nenhuma consistência quando for efetuada venda para lotes vencidos. Caso esteja marcado, o sistema sempre vai filtrar somente os lotes que não estão vencidos ao fazer uma nota fiscal de venda e ao fazer a venda no MPDV.

Ao fazer o faturamento direto do pedido de venda e o item tiver informado lote vencido, o sistema irá mostrar mensagem informando que a empresa não permite venda de lote vencido e o sistema não fará o faturamento.

Será apresentada a tela:

![](images/NewItem1433.png)

Tela Parâmetros Empresa.

## Nota

Para que a alteração desse parâmetro tenha efeito no MPDV é obrigatório fazer a importação das configurações no MPDV Integrador.
