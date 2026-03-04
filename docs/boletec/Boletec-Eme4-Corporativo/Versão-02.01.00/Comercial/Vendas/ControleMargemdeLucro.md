# Controle Margem de Lucro

![](lib/NewItem2637.png)

## Introdução

Implementado parâmetro chamado Calcular Margem Lucro, para que seja efetuado o cálculo do mesmo.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas.

## Como Faz?

1. 2. Implementado o parâmetro Calcular Margem Lucro com as opções Origem Margem Lucro. Com este parâmetro ligado, nos documentos de Pedido Venda, Cotação Venda e Notas Fiscais de Venda será efetuado o cálculo de margem de lucro.

Será apresentada a tela:

![](images/NewItem949.png)

Tela Pedido Venda.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como Faz?

1. 4. Ao atribuir um valor de % Margem Mínima para Bloqueio, este valor será utilizado para efetuar bloqueios dos documentos com margem de lucro menor que o mínimo requerido.

Será apresentada a tela:

![](images/NewItem950.png)

Tela Família Produtos Ativo.

## Nota

Caso o percentual acima não esteja definido, será utilizado o percentual informado no Parâmetros Filiais.

## Onde Faz?

1. 5. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedidos Vendas.

## Como Faz?

1. 6. Caso o parâmetro Calcular Margem Lucro esteja ligado, ao selecionar um item produto nos documentos citados anteriormente, será atribuído o % Margem Mínima para Bloqueio no item e ao confirmá-lo será calculado o percentual de margem de lucro em % Margem Lucro a partir da origem margem lucro configurada.

Será apresentada a tela:

![](images/NewItem951.png)

Tela Pedido Venda.

Da Origem Margem Lucro

## Onde Faz?

1. 7. Acessar o menu Compras > Manutenção de Produtos / Serviços > Manter Tabela de Preço Fornecedores.

## Como Faz?

1. 8. Efetuará o cálculo de percentual de margem de lucro utilizando como custo de entrada do produto o custo da Tabela de Preço do Fornecedor Padrão do Produto.

O preço estárá definido na Tabela de Preços do Fornecedor.

Será apresentada a tela:

![](images/NewItem953.png)

Tela Manter Tabela de Preço Fornecedores.

## Onde Faz?

1. 9. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como Faz?

1. 10. O preço atribuído será filtrado a partir do fornecedor padrão do produto, data de vigência, Filial, unidade do produto e o devido produto.

Será apresentada a tela:

![](images/NewItem954.png)

Tela Família Produtos Ativo.

Origem Margem Lucro – Custo Médio

Efetua o cálculo de percentual da margem de lucro utilizando como custo de entrada do produto o custo médio.

Origem Margem Lucro – Última Compra

Efetua o cálculo do percentual de margem de lucro utilizando como custo de entrada do produto o custo da última compra efetuada para o produto.

Cálculo para a % Margem de Lucro

Cálculo utilizado: (100 - (rValorConfiguradoCustoMargemLucro \* 100 / rValorUnitVenda)).

Custo de acordo com Origem Margem Lucro: rValorConfiguradoCustoMargemLucro.

Valor Unitário do Documento de Venda: rValorUnitVenda.

Do bloqueio do Documento

## Onde Faz?

1. 9. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como Faz?

1. 10. Implementado alçada chamada Margem Lucro Mínima. Com está alçada configurada juntamente com a política comercial, ao confirmar o documento Cotação Venda e Pedido Venda, o mesmo será bloqueado caso contenha itens com % Margem de Lucro menor que % Margem Mínima.

Será apresentada a tela:

![](images/NewItem955.png)

Tela Políticas Comerciais.
