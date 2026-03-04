# Movimentação Produto Cabeçalho

![](lib/NewItem2637.png)

## Introdução

Criado parâmetro para permitir informar no cabeçado dos documentos de venda Cotação de Venda/Pedido de Venda/Nota Fiscal de Venda a opção para o usuário preencher o campo Tipo de Movimento do Produto. Ao preencher está informação, o sistema irá atribuir o preenchimento no produto, calculando a tributação do mesmo conforme configuração do tipo de movimento da tributação do item.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Cotações Vendas.

## Como faz?

1. 2. Neste caso de uso foi implementado o parâmetro chamado Permite Informar Tipo Movimentação Produto.

Será apresentada a tela:

![](images/NewItem719.png)

Tela Cotação Vendas.

## Nota

Após efetuada a configuração, é necessário fechar e abrir o sistema novamente.

## Onde faz?

1. 3. Acessar o menu Vendas > Cotações Vendas > Registrar Cotação Simplificada.

## Como faz?

1. 4. Quando o parâmetro acima estiver ligado irá ser mostrado no documento o seguinte campo Tipo movimentação Produto.

Será apresentada a tela:

![](images/NewItem720.png)

Tela Cotações Vendas Simplificadas.

## Nota

Será através do campo Tipo Movimentação que será utilizado para os produtos para filtrar a tributação corretamente. O mesmo pode ser alterado desde que não tenha nenhum produto informado no documento.
