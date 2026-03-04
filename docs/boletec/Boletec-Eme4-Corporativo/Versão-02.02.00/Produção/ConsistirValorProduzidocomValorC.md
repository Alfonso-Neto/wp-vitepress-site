# Consistir Valor Produzido com Valor Composição

![](lib/NewItem2637.png)

## Introdução

Realizada implementação do campo Valor Total na parte Item Produto do documento de Ordem de Produção, o mesmo deve ser a multiplicação da Quantidade e o Valor Unitário, implementado consistência em que o sistema só permita a confirmação do item caso o Total Valor Bruto apresentado na tela de Composição seja igual ao Valor Total do Item Produto da Ordem Produção.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Produção > Ordem Produção.

## Como Faz?

1. 2. Neste caso de uso foi implementado o parâmetro Consistir Vlr. Tot. Produzido com Vlr. Tot. Comp.

Será apresentada a tela:

![](images/NewItem2073.png)

Tela Ordem Produção.

## Nota

O valor total (Valor Bruto) dos itens composição utilizam por padrão 6 casas decimais. Para evitar inconsistências erradas deve-se configurar a quantidade de casas decimais do valor unitário para 6 casas.

## Onde Faz?

1. 3. Acessar o menu Produção > Ordem Produção > Registrar Ordem Produção.

## Como Faz?

1. 4. Com o parâmetro acima marcado, no seguinte caso de uso, ao confirmar um item produzido será apresentado uma consistência ao usuário caso o valor total dos itens composição seja diferente do valor total do item produzido.

Será apresentada a tela:

![](images/NewItem2068.png)

Tela Ordem Produção.

Será apresentada a tela:

![](images/NewItem2070.png)

Tela Ordem Produção.

Será apresentada a tela:

![](images/NewItem2072.png)
