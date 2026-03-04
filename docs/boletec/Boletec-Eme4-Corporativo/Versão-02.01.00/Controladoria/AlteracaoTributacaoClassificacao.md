# Alteração Tributação Classificação TIPI

![](lib/NewItem2637.png)

## Introdução

Foram efetuados ajustes referentes a regra de negócio da Tributação Classificação TIPI. A partir deste ajustes, a maneirá de utilizar as Tributações a partir da Classificação TIPI, as Classificações Origens e importações mudaram de comportamento.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral.

## Como faz?

1. 2. Para utilizar a funcionalidade requerida é necessário configurar o Parâmetro Empresa, ligando o parâmetro Utiliza Classificação TIPI para Tributação Produto.

Será apresentada a tela:

![](images/NewItem270.png)

Tela Parâmetros Empresa.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos.

## Como faz?

1. 4. Ao ligar o parâmetro citado, deve-se entrar no campo de Tributações Produtos e configurar quais as Classificações TIPI’s estárão vinculadas as Tributações Produtos.

Será apresentada a tela:

![](images/NewItem448.png)

Tela Tributações Produtos.

## Onde faz?

1. 5. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como faz?

1. 6. Após a Tributação Produto vinculada a uma Classificação TIPI, é necessário incluir uma Tributação Família.

Será apresentada a tela:

![](images/NewItem273.png)

Tela Tributação Produto.

## Nota

Na tela acima, as Tributações Produtos serão filtradas a partir do vinculo com a Classificação TIPI selecionada.

Quando a Classificação TIPI é utilizada na Tributação Produto, as Classificações Origem de Entrada e Saída serão atribuídas a partir da configuração da Tributação família.

## Onde faz?

1. 7. Acessar o menu Elementos Fundamentais > Impostos > Classificação TIPI.

## Como faz?

1. 8. Em seguida deve-se incluir uma Tributação Classificação TIPI para a Classificação TIPI escolhida na Tributação Família.

Será apresentada a tela:

![](images/NewItem276.png)

Tela Classificações TIPI.

## Onde faz?

1. 9. Acessar o menu Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos.

## Como faz?

1. 10. É necessário que na Tributação Produto escolhida na Tributação Família os parâmetros: Usar Alíquota IPI TIPI, Usar Alíquota COFINS TIPI e Usar Alíquota PIS TIPI estejam ligados conforme mostrado abaixo.

Será apresentada a tela:

![](images/NewItem449.png)

Tela Tributações Produtos.

## Onde faz?

1. 11. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como faz?

1. 12. A partir das alterações feitas na Tributação Classificação TIPI, rotinas de replicação de registros e importações foram modificadas. No grid de Família Produtos, foram criadas novas ações como: Importar Tributação Família com Class. Origem e Replicar Tributação Família por Filial.

Será apresentada a tela:

![](images/NewItem278.png)

Tela Ações.

## Onde faz?

1. 13. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedidos Vendas > Item Produto > Tributação Produto > Geral.

## Como faz?

1. 14. Ao lançar um Documento de entrada ou saída, na Tributação do Item Produto serão atribuídos os valores.

Será apresentada a tela:

![](images/NewItem279.png)

Tela Item Produto.

## Nota

Para importar uma tributação família com classificação origem deve-se clicar nas ações da Família Produto: Importar Tributação Família com Classif. Origem, com isso será aberto ao usuário uma tela para escolher o arquivo de importação.

Caso ocorra algum erro na importação um log de erros é mostrado ao usuário.

## Onde faz?

1. 15. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos Ativos.

## Como faz?

1. 16. Para replicar uma tributação família por filial, deve-se clicar nas ações da Família Produto: Replicar Tributação Família por Filial, com isso será aberto ao usuário um painel para escolher a filial de origem e as filiais destino.

A replicação acontecerá para os produtos selecionados no grid ou para todos caso nenhum esteja selecionado.

Será apresentada a tela:

![](images/NewItem281.png)

Tela Família Produtos Ativo.

## Onde faz?

1. 17. Acessar o menu Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos.

## Como faz?

1. 18. Para importar as Classificações TIPI na Tributação Produto deve-se clicar nas ações das Tributações Produtos. Importar NCM Tributação Produto, com isso será aberto ao usuário uma tela para escolher o arquivo de importação.

Será apresentada a tela:

![](images/NewItem282.png)

Tela Ações.

## Nota

Caso ocorra algum erro na importação um log de erros é mostrado ao usuário.

[Clique aqui para download do Layout](http://www.multsistemas.com.br/boletec/Download/Layout%20Altera%C3%A7%C3%B5es%20Importa%C3%A7%C3%B5es.rar)

[Clique aqui para download do Layout](http://www.multsistemas.com.br/boletec/Download/Import%20Trib.%20Familia.rar)

[Clique aqui para download do Layout](http://www.multsistemas.com.br/boletec/Download/Import%20Classificacao%20TIPI%20Trib%20Prod.rar)
