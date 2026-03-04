# Tributação de Produto por Lote

![](lib/NewItem2637.png)

Tributação de Produto por Lote

Objetivo

Em algumas situações a tributação de saída de produto pode ser diferente, de acordo com entrada do produto. Exemplo, o mesmo produto é comprado do mercado nacional ou comprado através de importação Direta.

Para atender essa necessidade foi implementado na tributação da Família pode informar o lote do produto.

Regras para Funcionamento

- Ao cadastrar a tributação, buscar o lote pelo [ ... ], irá mostrar todos os lotes de todos os produtos cadastrados na família produto.

- Nas Movimentações fiscais a checagem se existe tributação por lote é feita campo do código do lote, então para que funcione para todos os produtos é necessário manter um padrão. Isso facilita para não precisar cadastrar uma tributação de lote para cada produto, principalmente quando se usa grade de produtos.

- Somente irá funcionar a tributação por lote quando tiver filial cadastrada na tributação, se a mesma estiver em branco, o sistema irá buscar a tributação com vigência mais atual.

- É necessário possuir uma tributação na família produto sem lote informado, será utilizado no pedido de venda onde não é obrigatório informar o lote, caso não existir sistema irá alertar usuário no momento de realizar cotação de venda/Pedido de Venda

- Ao digitar o lote, o sistema irá recarregar a tributação do item de acordo com o Lote selecionado

- Ao transportar pedidos de venda, o sistema irá atribuir os lotes de acordo com a disponibilidade de estoque, já carregando a tributação correta.

- Essa parametrização está disponível apenas nos itens Nota Fiscal de Venda, Pedido de Venda, Cotação de Venda e Devolução de Venda.

Cadastro de Produtos

Caminho da Tela:  Elementos Fundamentais > Produtos > Familia Produtos

![](images/NewItem2537.png)
