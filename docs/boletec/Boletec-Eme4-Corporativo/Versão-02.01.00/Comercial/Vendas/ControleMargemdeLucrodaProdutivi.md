# Controle Margem de Lucro da Produtividade da Venda

![](lib/NewItem2637.png)

## Introdução

Implementado o parâmetro Calcular Margem Lucro e o Origem Margem Lucro.

## Onde faz?

## 1.1. Acessar o menu Elementos Fundamentais > Tipo de Documentos > Vendas > Pedidos Vendas.

## Como faz?

1. 2. Com este parâmetro ligado, nos documentos de Pedido Venda, Cotação Venda e Notas Fiscais de Venda será efetuado o cálculo de margem de lucro.

Será apresentada a tela:

![](images/NewItem1126.png)

Tela Pedido Venda.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como faz?

1. 4. Ao atribuir um valor de % Margem Mínima para Bloqueio neste caso de uso, este valor será utilizado para efetuar bloqueios dos documentos com margem de lucro menor que o mínimo requerido.

Será apresentada a tela:

![](images/NewItem1127.png)

Tela Família Produtos Ativo.

## Onde faz?

1. 5. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais > Vendas > Documento Vendas.

## Como faz?

1. 6. Caso o percentual acima não esteja definido, será utilizado o percentual informado no Parâmetros Filiais.

Será apresentada a tela:

![](images/NewItem1128.png)

Tela Parâmetros Filiais.

## Nota

Caso o parâmetro Calcular Margem Lucro esteja ligado, ao selecionar um item produto nos tipos de documentos, será atribuído o % Margem Mínima para Bloqueio no item. Ao confirmá-lo será calculado o percentual de margem de lucro em % Margem Lucro a partir da origem margem lucro configurada.

## Onde faz?

1. 7. Acessar o menu Compras > Manutenção Produtos / Serviços > Manter Tabela de Preço Fornecedores.

## Como faz?

1. 8. Efetua o cálculo percentual de margem de lucro utilizando como custo de entrada do produto o custo da Tabela de Preços do Fornecedor Padrão do Produto. O preço está definido na Tabela de Preços do Fornecedor.

Será apresentada a tela:

![](images/NewItem1130.png)

Tela Manter Tabela de Preço Fornecedores.

Origem Margem Lucro – Custo Médio

Efetua o cálculo de percentual margem de lucro utilizando como custo de entrada do produto o custo médio.

Origem Margem Lucro – Última Compra

Efetua o cálculo de percentual margem de lucro utilizando como custo de entrada do produto o custo da última compra efetuada para o produto.

Origem Do cálculo para o % Margem de Lucro

Cálculo utilizado: (100 - (rValorConfiguradoCustoMargemLucro \* 100 / rValorUnitVenda));

rValorConfiguradoCustoMargemLucro: Custo de acordo com Origem Margem Lucro.

rValorUnitVenda: Valor Unitário do Documento de Venda.

## Onde faz?

1. 9. Acessar o menu Vendas > Manutenção Comercial > Políticas > Definir Alçadas.

## Como faz?

1. 10. Implementada alçada chamada Margem Lucro Mínima. Com está alçada configurada juntamente com a política comercial, ao confirmar o documento Cotação Venda e Pedido Venda, o mesmo será bloqueado caso tenha itens com % Margem de Lucro menor que % Margem Mínima.

Será apresentada a tela:

![](images/NewItem1132.png)

Tela Definir Alçadas.
