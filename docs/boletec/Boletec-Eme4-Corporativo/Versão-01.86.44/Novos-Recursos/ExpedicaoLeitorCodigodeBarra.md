# Expedição Leitor Código de Barra

![](lib/NewItem2637.png)

## Introdução

Implementado rotina para conferência da expedição diretamente no caso de uso de gerar nota fiscal.

## Onde Faz?

1. 1. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedidos Vendas.

## Como Faz?

1. 2. Neste caso de uso será incluído o pedido de venda que posteriormente será registrado junto ao pedido de venda.

Será apresentada a tela:

![](images/NewItem2236.png)

Tela Pedido Venda.

## Onde Faz?

1. 3. Acessar o menu Vendas > Pedidos Vendas > Liberação Conferência Pedidos.

## Como Faz?

1. 4. Neste caso de uso serão apresentados os Pedidos A Conferir e os Liberado Conferência.

Será apresentada a tela:

![](images/NewItem1467.png)

Tela Liberação Conferência Pedidos.

|  |  |
| --- | --- |
| Liberado Conferência | Com essa Status o pedido de venda, estárá disponível para gerar a nota fiscal de venda. |

|  |  |
| --- | --- |
| A Conferir | Caso o pedido tenha seu Status atualizado para Liberado Conferência e o usuário decida que o mesmo não deverá ser liberado, poderá selecionar a opção A Conferir. |

## Onde Faz?

1. 5. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais.

## Como Faz?

1. 6. Neste caso de uso se deve marcar o parâmetro Controla Conferência.

Será apresentada a tela:

![](images/NewItem1466.png)

Tela Nota Venda.

## Onde Faz?

1. 7. Acessar o menu Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais.

## Como Faz?

1. 8. Com o parâmetro acima marcado, neste caso de uso irá habilitar o campo Pedido de Venda no cabeçalho do documento, esse irá carregar todos os itens produto do pedido Liberado Conferência.

Será apresentada a tela:

![](images/NewItem2237.png)

Tela Nota Venda.

## Nota

No Item Produto os itens permaneceram em vermelho até que seja feita a correta conferência de cada um dos itens, liberando o mesmo. Assim o item que estáva em vermelho ficará preto.
