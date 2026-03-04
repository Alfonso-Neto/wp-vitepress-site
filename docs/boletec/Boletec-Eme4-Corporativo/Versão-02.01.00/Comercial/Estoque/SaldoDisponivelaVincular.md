# Saldo Disponível a Vincular

![](lib/NewItem2637.png)

## Introdução

Implementado os campos Saldo Disponível a Vincular e Saldo Remanescente.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa.

## Como faz?

1. 2. Para que as colunas fiquem visíveis ao usuário, é necessário marcar o parâmetro Controla Saldo Quantidade Vinculado OC x PV.

Será apresentada a tela:

![](images/NewItem747.png)

Tela Parâmetros Empresa.

## Onde faz?

1. 3. Acessar o menu Estoque > Consultar Estoque de Produtos Estoque.

## Como faz?

1. 4. Os campos podem ser visualizados na seguinte tela.

Será apresentada a tela:

![](images/NewItem749.png)

Tela Consultar Estoque de Produtos Estoque.

## Nota

Ao gravar um registro no caso de uso Pedido de Vendas Relacionados Item no menu Compras > Ordens de Compra > Registrar Ordens de Compra, a rotina implementada irá calcular o saldo disponível a vincular e remanescente, atualizando os valores no estoque.

O campo Saldo Disponível a Vincular recebe a soma do campo saldo a vincular da ordem de compra, sendo este, utilizado para calcular o Saldo Remanescente que é a soma referente à seguinte fórmula: Saldo Remanescente = Qtde Física - (Qtde Bloq Vendas + Qtde Pedido Vendas) + (Qtde Ordem Compra - Saldo Disponível a Vincular).
