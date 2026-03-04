# Imagens Produtos Cadastrados

![](lib/NewItem2637.png)

## Introdução

Implementado parâmetro nos Tipos de Documentos Cotação de Venda e de Pedido de Venda, chamado Mostrar Imagem F2 Produto, que indica se vai estár disponível a aba com as imagens dos produtos.

Implementado parâmetro chamado Mostrar Imagens na Consulta Estoque nos parâmetros gerais empresa.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Cotações Vendas.

## Como Faz?

1. 2. Implementado o parâmetro Mostrar Imagem F2 Produto, que serve para ser indicado se a aba com as imagens dos produtos estárá visível ou não.

Será apresentada a tela:

![](images/NewItem964.png)

Tela Cotação Vendas.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como Faz?

1. 4. As imagens são cadastradas como Anexos dos Produtos. Para que as imagens apareçam na aba nova criada ela tem que estár cadastrada como Imagem no Tipo de Arquivo no Anexo,.

Será apresentada a tela:

![](images/NewItem966.png)

Tela Família Produtos Ativo.

## Onde Faz?

1. 5. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedidos Vendas.

## Como Faz?

1. 6. Para visualizar as imagens dos produtos deve-se abrir a seleção dos itens.

Será apresentada a tela:

![](images/NewItem967.png)

Tela Pedido Venda.

## Como Faz?

1. 7. Ao abrir a escolha dos Produtos nos campos demonstrados acima, irá ser mostrada a nova aba F8 – Imagens Produtos. Para acessar essa aba foi implementado o atalho F8, e para a navegação entre as imagens foram implementado os atalhos Ctrl + \< e Ctrl + \>.

Será apresentada a tela:

![](images/NewItem968.png)

Tela Produto.

## Nota

Caso ocorra algum erro de Arquivo inválido ou não encontrado! na primeirá vez que abrir a aba com as imagens, feche o sistema e abra novamente. Esse erro ocorre, pois, em alguns casos, o caminho da imagem gravada no banco não corresponde ao caminho em que ela se encontra no servidor. Esse erro ocorre apenas na primeirá vez que abrir a aba nova, quando ocorre.

## Onde Faz?

1. 8. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como Faz?

1. 9. Implementado o parâmetro Mostrar Imagens na Consulta Estoque nos parâmetros da empresa. Com esse campo marcado o sistema habilitará a guia com as imagens dos produtos no caso de uso Consultar Estoque Produtos Vendas.

Será apresentada a tela:

![](images/NewItem969.png)

Tela Parâmetros Empresa.

## Onde Faz?

1. 10. Acessar o menu Vendas > Consultar Estoque Produtos Vendas.

## Como Faz?

1. 11. Com o parâmetro acima marcado, neste caso de uso será apresentado o campo Imagens Produto.

Será apresentada a tela:

![](images/NewItem970.png)

Tela Consultar Estoque Produtos Vendas.
