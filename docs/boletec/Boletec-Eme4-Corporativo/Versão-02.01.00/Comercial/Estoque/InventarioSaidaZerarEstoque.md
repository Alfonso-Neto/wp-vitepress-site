# Inventário Saída Zerar Estoque

![](lib/NewItem2637.png)

## Introdução

Realizada implementação na tela de Inventário de Saída, onde é possível zerar o estoque dos produtos.

É possível informar a quantidade de produtos a serem zerados, o período em que os mesmos não possuíram movimentação e se os mesmos deverão ser inativados ou não.

## Onde Faz?

1. 1. Acessar o menu Estoque > Inventário > Registrar Inventário Saída Direto.

## Como Faz?

1. 2. Ao acessar o caso de uso de Registrar Inventário Saída, clicar em incluir ou ![](images/NewItem829.png). Após selecionar um Tipo de Documento no grid no Item basta clicar no botão ![](images/NewItem830.png) e selecionar o parâmetro Zerar Estoque Filial Documento.

Será apresentada a tela:

![](images/NewItem831.png)

Tela Inventário Saída.

## Nota

O parâmetro Qtde Produtos a Zerar indica o número de produtos que devem ser zerados, o sistema selecionará os dez ordenados por código reduzido.

O parâmetro Qtd Dias Sem Movimentação indica que só devem ser zerados os produtos que possuírem  movimentação no estoque dos últimos dias.

O campo Inativar caso esteja marcado além de zerar os produtos selecionados também irá inativar.

As opções devem ser selecionadas antes de Incluir Itens a Zerar, as alterações feitas após a inclusão não serão levadas em consideração no momento da confirmação do Documento.
