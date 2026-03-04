# Simulação Preço de Custo e Venda

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite efetuar a simulação de preço de Custo e de Venda a partir do Preço Fornecedor Produto.

## Onde faz?

1. 1. Acessar o menu Compras > Manutenção Produtos / Serviços > Manter Tabela de Preço Fornecedores

## Como faz?

1. 2. A simulação de preço de custo do produto ocorre, e a simulação de preço venda ocorrerá dentro dos Documentos.

Será apresentada a tela:

![](images/NewItem364.png)

Tela Manter Tabela de Preço Fornecedores.

## Onde faz?

1. 3. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedido Vendas Simplificado.

## Como faz?

1. 4. Para efetuar a simulação de preço de venda, deve-se inserir um item documento no documento de pedido ou cotação e clicar em Simular Preço Vendas F9.

Será apresentada a tela:

![](images/NewItem365.png)

Tela Pedido Vendas Simplificados.

## Onde faz?

1. 5. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros do Usuário.

## Como faz?

1. 6. Os dois casos de uso demonstrados acima abrem a mesma tela para simulação preço de vendas ou custos, porém na simulação de venda dependendo do usuário pode configurar para permitir acesso aos dados de compra e última compra de acordo com parâmetros de usuário.

Será apresentada a tela:

![](images/NewItem366.png)

Tela Parâmetros do Usuário.

## Onde faz?

1. 7. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como faz?

1. 8. Configurar um fornecedor padrão no Produto Papel Compras.

Será apresentada a tela:

![](images/NewItem1174.png)

Tela Família Produtos Ativos.

## Onde faz?

1. 9. Acessar o menu Compras > Manutenção Produtos / Serviços > Tabela Preço Fornecedor.

## Como faz?

1. 10. Se deve cadastrar uma tabela de preço fornecedor para o fornecedor padrão.

Será apresentada a tela:

![](images/NewItem1175.png)

Tela Tabela Preço Fornecedor.

## Onde faz?

1. 11. Acessar o menu Compras > Manutenção Produtos / Serviços > Manter Tabela de Preço Fornecedores.

## Como faz?

1. 12. Deve ser cadastrado um Preço Fornecedor e um Preço Fornecedor Produto para o produto vinculando produto papel compras X Tab. Preço Fornecedor.

Será apresentada a tela:

![](images/NewItem1176.png)

Tela Manter Tabela de Preço Fornecedores.

## Onde faz?

1. 13. Acessar o menu Compras > Manutenção Produtos / Serviços > Formação de Preços Fornecedores.

## Como faz?

1. 14. Cadastrar um Índice Formação de Preço para a Família Grupo ou Produto, para buscar os índices multiplicados e fatores padrão da família.

Será apresentada a tela:

![](images/NewItem1177.png)

Tela Índice Formação Preço.

## Onde faz?

1. 15. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedido Vendas Simplificado.

## Como faz?

1. 16. No cabeçalho são mostrados: o produto papel compras, a unidade papel compras, o fornecedor posicionado do Preço Fornecedor e o estádo.

- O Estado inicialmente assume-se o estádo da filial, para buscar o ICMS Estadual da saída.

- O ICMS de Entrada é buscado do ICMS Estadual do Estado do Fornecedor.

- Os impostos de Entrada e Saída de Compra e Venda são atribuídos da Tributação Produto Entrada/Saída.

- Os valores Frete, Multiplicador de Custo, Multiplicador UF, Margem Empresa, Margem Mínima e Margem Sugerida são trazidos do Índice Formação de Preço.

- O % Financeiro é trazido com valor zero e somente é atribuído pelo usuário.

- O Custo Bruto, Multiplicador Desconto e Custo Líquido são atribuídos do Preço Fornecedor Produto. Caso trocado a unidade em tempo de simulação é procurado novos valores de acordo com filtro pela unidade no Preço Fornecedor Produto.

- Ao clicar em Carregar Preço de Venda é gravado uma nova Ocorrência Simulação Preço Venda e carregado o valor do campo Preço de Venda para o valor unitário do item documento.

Será apresentada a tela:

![](images/NewItem1180.png)

Tela Assistente para Formar Preço de Venda.

## Nota

Caso seja clicado para abrir uma Ocorrência Simulação Preço Custo, todos os valores atribuídos a tela são da devida ocorrência.
