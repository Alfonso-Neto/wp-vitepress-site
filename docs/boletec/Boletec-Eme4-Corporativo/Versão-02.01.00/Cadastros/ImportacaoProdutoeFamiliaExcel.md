# Importação Produto e Família Excel

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite importação de arquivo.csv gerado a partir de planilha Excel dos produtos / família.

## Onde Faz?

1. 1. Acessar o menu Integração Externa > Integração Padrão > Importações.

## Como Faz?

1. 2. Efetuar a importação do novo Layout LayoutImpProdGrupoMC, deve estár inserido no sistema.

A importação segue Layout de acordo com o arquivo em anexado Planilha\_Cadastramento\_MC.xlsx. Este arquivo é exportado para .csv pelo cliente para efetuar a importação.

Será apresentada a tela:

![](images/NewItem1133.png)

Tela Importações.

## Nota

O layout de importação contém uma parte dinâmica, ou seja, poderão ser adicionadas colunas. As colunas que poderão ser adicionadas são referentes ao Grupo de Variações, ou seja, somente poderão ser adicionadas colunas entre as colunas Código e Bruto. Todas as colunas que estiverem entre as colunas Código e Bruto serão consideradas Grupo de Variações.

Não poderão ser adicionadas colunas com nomes idênticos as colunas contidas no Grupo de Variação.

As colunas do Grupo de Variação deverão obedecer ao seguinte padrão: podem conter acento e o caractere especial ‘/’, porém não podem conter outros caracteres especiais.

## Como Faz?

1. 3. A coluna do layout Assunto não poderá sofrer alteração na escrita dos valores, pois está coluna é utilizada na implementação para se localizar sobre onde é o cabeçalho das colunas e para saber o tipo de importação.

Será apresentada a tela:

![](images/NewItem1203.png)

Tela Cadastro de Produtos Optimizado.

[Clique aqui para download do Layout](http://www.multsistemas.com.br/boletec/Download/Layout%20-%20Importa%C3%A7%C3%A3o%20Produtos.rar)
