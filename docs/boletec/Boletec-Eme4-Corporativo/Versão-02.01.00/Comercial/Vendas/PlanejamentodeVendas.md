# Planejamento de Vendas

![](lib/NewItem2637.png)

## Introdução

Realizado nova implementação que seja possível controlar as metas dos representantes e vendedores diariamente. E tais metas podem ser de serviço ou produto.

## Onde faz?

1. 1. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedidos Vendas.

## Como faz?

1. 2. Inicialmente foi implementado o caso de uso Contas Planejamento para que seja possível vincular tanto produto quando serviço ao plano de visualização do planejamento de vendas. Para os clientes que já utilizam o planejamento de vendas, ao publicar os módulos, o sistema criará automaticamente as contas planejamentos com os analíticos utilizados no plano de visualização já cadastrado.

Será apresentada a tela:

![](images/NewItem588.png)

Tela Planejamento Contas.

## Onde faz?

1. 3. Acessar o menu Vendas > Pedidos Vendas > Registrar Planejamento de Venda.

## Como faz?

1. 4. Para o planejamento de vendas, foi implementado a opção Mensal Rateio Diário no campo Periodicidade para que seja possível cadastrar um planejamento mensal mas rateado por dia.

Será apresentada a tela:

![](images/NewItem589.png)

Tela Registrar Planejamento de Venda.

## Onde faz?

1. 5. Acessar o menu Vendas > Planejamento de Vendas > Registrar Planejamento de Venda > Ações > Refazer Plano.

## Como faz?

1. 6. Esta ação é necessária quando há mudanças no Plano de Visualização vinculado ao Planejamento.

A ação deve ser executada para cada Item de Metas de Venda.

Selecionar o Vendedor e em seguida acessar Ações > Lançamentos Mensais.

Será apresentada a tela:

![](images/NewItem590.png)

Tela Registrar Planejamento de Venda.

## Onde faz?

1. 7. Acessar o menu Vendas > Planejamento de Vendas > Consultar Metas.

## Como faz?

1. 8. No caso de uso Consultar Metas foi implementado a coluna Custo. Esta coluna é alimentada somente pelas notas de vendas, com o intuito de mostrar o custo total dos produtos. Esta coluna está disponível somente para os planejamentos Diários.

Será apresentada a tela:

![](images/NewItem591.png)

Tela Consultar Metas.
