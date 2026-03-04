# Preço Mínimo de Venda e Alçada Preço Mínimo

![](lib/NewItem2637.png)

## Introdução

Implementado dentro do parâmetro Tipo a opção Preço Mínimo dos itens de tabelas de preços.

## Onde faz?

1. 1. Acessar o menu Vendas > Administração de Preços > Criar Tabelas de Preços.

## Como faz?

1. 2. Neste caso de uso foi adicionada a opção de Preço Mínimo dentro do parâmetro Tipo. Nestá opção será registrado o valor preço mínimo do produto.

Será apresentada a tela:

![](images/NewItem1899.png)

Tela Criar Tabelas de Preços.

## Onde faz?

1. 3. Acessar o menu Vendas > Administração de Preços > Registrar Listas Preços.

## Como faz?

1. 4. Neste caso de uso foi implementado o campo Item Tabela Preço Mínimo, para que sejam informado o item tabela preço mínimo.

Será apresentada a tela:

![](images/NewItem1900.png)

Tela Registrar listas Preços.

## Nota

Este item tabela não ficará visível nos documentos, ou seja, ele é basicamente utilizado para configurar o preço mínimo. Sempre haverá para o produto somente um preço mínimo.

## Como faz?

1. 5. No grid Preços Produtos dentro de ![](images/NewItem1901.png) foi implementado o parâmetro Atualizar Itens Tabela Preço Mínimo.

Será apresentada a tela:

![](images/NewItem1902.png)

Tela Ações.

## Onde faz?

1. 6. Acessar o menu Vendas > Manutenção Comercial > Políticas > Definir Alçadas.

## Como faz?

1. 7. Neste caso de uso foi criada a alçada Preço Mínimo Venda do Item Tabela para que em documentos de cotação ou pedido de venda, quando o valor da venda para o produto for inferior ao informado no item tabela seja efetuado o bloqueio. Após o documento bloqueado, o mesmo deverá ser liberado por alçada, a política irá se basear sobre o valor unitário com desconto.

Será apresentada a tela:

![](images/NewItem1903.png)

Tela Definir Alçadas.

## Onde faz?

1. 8. Acessar o menu Vendas > Manutenção Comercial > Políticas > Políticas Comerciais.

## Como faz?

1. 9. Após definir a alçada, ela deverá ser configurada em uma política comercial.

Será apresentada a tela:

![](images/NewItem1904.png)

Tela Políticas Comerciais.

## Nota

Rotina liberada a partir da versão 02.02.00 do M3 Corporativo.
