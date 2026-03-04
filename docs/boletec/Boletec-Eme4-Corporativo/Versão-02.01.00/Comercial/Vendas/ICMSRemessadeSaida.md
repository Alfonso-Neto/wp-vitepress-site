# ICMS Remessa de Saída

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que preenche automaticamente o campo Valor Unitário de cada item produto carregado, com um valor proveniente da nota de compra, formado pelo valor do campo Base ICMS dividido pela quantidade do item, ou seja.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Remessa/Retorno > Remessa Saída.

## Como Faz?

1. 2. Com o parâmetro Utiliza Base ICMS Transp. Notas Compras estiver marcado, ao transportar uma nota de compra para a remessa de saída sistema irá considerar a base de ICMS para o valor liquido do item, e para o valor unitário irá considerar a base ICMS dividido pela quantidade.

Será apresentada a tela:

![](images/NewItem1116.png)

Tela Nota Remessa Saída.

## Nota

Caso o item da nota de compra não possuir ICMS Isento o sistema continuará a considerar o valor unitário, assim como é atualmente.
