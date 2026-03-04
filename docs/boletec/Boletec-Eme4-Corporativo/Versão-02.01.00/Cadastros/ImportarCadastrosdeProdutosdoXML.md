# Importar Cadastros de Produtos do XML

![](lib/NewItem2637.png)

## Introdução

Implementada customização da importação para o cadastro dos produtos e seu NCM que constam na DI, através da importação do XML da DI que é gerado pela Receita Federal. Seria importar a descrição do produto e seu NCM apenas para agilizar o cadastro de produtos.

## Onde faz?

1. 1. Acessar o menu Compras > Processo de Importação > Impostar Produtos Declaração Importação.

## Como faz?

1. 2. Para a importação, deverá ser informado a família grupo que será utilizado nos produtos e o arquivo XML da declaração de importação.

Será apresentada a tela:

![](images/NewItem487.png)

Tela Importar Produtos Declaração Importação.

## Nota

Para a importação, o sistema irá considerar a tag `<dadosMercadoriaCodigoNcm>` para o código NCM do produto, e a tag `<descricaoMercadoria>` para o nome do produto a ser importado.

Caso já existir o produto com a mesma NCM e descrição, o sistema não importará novamente o mesmo.

## Como faz?

1. 3. Sistema irá considerar da família grupo informado na tela de importação.

No rodapé do caso de uso, haverá um log Importação para mostrar os produtos que foram importados com sucesso e possíveis erros encontrados.

## Nota

Ao clicar em Importar, será efetuada a importação dos produtos contidos no XML. Caso seja clicado no ícone Mostrar Navegador ![](images/NewItem489.png), serão mostradas todas as importações com seus devidos logs.

[Clique aqui para download do Layout](http://www.multsistemas.com.br/boletec/Download/Exemplo%20Importa%C3%A7%C3%A3o.rar)
