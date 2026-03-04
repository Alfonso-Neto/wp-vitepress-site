# Faturamento FMP

![](lib/NewItem2637.png)

## Introdução

Em Vendas > Faturamento > Faturamento Vendas FMP, criado novo caso de uso, que tem por finalidade gerar notas fiscais de vendas em rascunho. Nele será apresentado itens de ordens de produção com origem de pedidos, e itens de pedidos que geraram ordens de produção, ou seja, neste caso de uso somente é listado os itens de pedidos que possuem ordens de produção e itens de ordens de produção que são provenientes de pedidos.

Para filtros deste caso de uso, há o campo Tipos de Documento, onde serão filtrados os tipos de documentos que possuírem a parte Item Serviço X Produto. Pode-se também filtrar pelo prazo de entrega dos itens do pedido.

Será apresentada a tela:

![](images/NewItem84.png)

Tela Faturamento Vendas FMP.

## Nota

No grid de Pedidos / Ordens serão apresentados com cores diferentes:

- Em Preto – Não passaram por nenhuma Etapa da produção.

- Em Azul – Estão em andamento na produção.

- Em Verde – Estão fechadas.

- Em Vermelho – situação condenado.

## Nota

Ao clicar em Gerar Nota Fiscal, sistema irá gerar as notas com os serviços principais dos itens dos produtos do pedido de venda, ou seja, irá incluir na nota somente os serviços principais que serão prestádos pela produção.

## Como Faz?

1. 1. Para os serviços adicionais, foi criada a ação Atualizar Notas de Pedidos Selecionados no grid dos Itens de Pedidos. Quando acionada está ação, sistema irá atualizar a nota de venda adicionando na mesma os itens de conserto prestádos.

Será apresentada a tela:

![](images/NewItem85.png)

Tela Faturamento Vendas FMP.

## Nota

No rodapé irá apresentar um log mostrando se foi adicionado.

## Nota

Foi criada a coluna Situação NF no Grid de Itens Pedidos e Itens Ordens para saber se a nota já está gerada.
