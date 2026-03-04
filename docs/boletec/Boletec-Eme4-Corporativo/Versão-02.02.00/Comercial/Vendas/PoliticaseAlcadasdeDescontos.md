# Políticas e Alçadas de Descontos

![](lib/NewItem2637.png)

## Introdução

Este caso de uso tem por finalidade configurar as regras de políticas de desconto da empresa. Neste caso de uso deverá ser configurado os produtos, grupos de produto, serviços ou grupo de serviços e os respectivos clientes que entrarão na política de desconto para cada produto.

## Onde faz?

1. 1. Acessar o menu Vendas > Manutenção Comercial > Políticas > Políticas de Desconto.

## Como faz?

1. 2. Este caso de uso tem por finalidade configurar as regras de políticas de desconto da empresa. Deverão ser configurados os produtos, grupos de produto, serviços ou grupo de serviços e os respectivos clientes que entrarão na política de desconto para cada produto/serviço.

Será apresentada a tela:

![](images/NewItem1716.png)

Tela Políticas de Desconto.

## Nota

Todo Item Produto, Serviço ou Grupo Política Desconto incluído necessita de um percentual base de desconto para ser salvo.

Ao incluir os clientes da guia Clientes Política Desconto, o percentual de desconto da manutenção comercial do cliente será preenchido automaticamente. No caso dos percentuais base e manutenção comercial serem divergentes será marcado o campo Divergente.

## Como faz?

1. 3. Os clientes poderão ser inclusos por determinado estádo ou por categoria a partir da ação ![](images/NewItem1717.png) do grid Clientes Política Desconto.

Será apresentada a tela:

![](images/NewItem1718.png)

Tela Políticas de Desconto.

## Nota

Com a configuração acima efetuada, ao incluir um Pedido / Cotação de Vendas para os itens e clientes políticas desconto, o percentual de desconto configurado será carregado para o item da venda.

## Onde faz?

1. 4. Acessar o menu Vendas > Manutenção Comercial > Políticas > Definir Alçadas.

## Como faz?

1. 5. A partir das políticas de desconto, foi criada também a nova alçada de bloqueio Desconto Superior a Política de Desconto.

Será apresentada a tela:

![](images/NewItem1719.png)

Tela Definir Alçadas.

## Nota

Quando configurada, não será permitido registrar cotações e pedidos com um desconto superior ao configurado na política de desconto. Estas cotações e pedidos ficarão com o status Bloqueado esperando a liberação de alçada. Cotações de vendas já autorizadas com o desconto poderão ser carregadas nos pedidos, sem que o pedido fique bloqueado.

## Onde faz?

1. 6. Acessar o menu Vendas > Manutenção Comercial > Políticas > Políticas Comerciais.

## Como faz?

1. 7. Após a definição da alçada, ela deverá ser configurada em uma Política comercial.

Será apresentada a tela:

![](images/NewItem1720.png)

Tela Políticas Comerciais.
