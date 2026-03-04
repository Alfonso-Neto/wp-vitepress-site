# Carregar Cupom Fiscal de Consumidor Final

![](lib/NewItem2637.png)

## Introdução

Foi criado um novo parâmetro no Tipo de Documento de Devolução de Venda e de Remessa Saída chamado Permite Carregar Vendas de Consumidor Final que indica se o Tipo do Documento permite essa nova opção ou não.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Devoluções Vendas.

## Como faz?

1. 2. Implementado o parâmetro Permite Carregar Vendas de Consumidor Final no Tipo de Documento de Devolução de Venda e no Tipo de Documento Remessa Saída, que serve para ser indicado se o Tipo de Documento permite carregar os itens dos cupons fiscais do cliente Consumidor Final.

Será apresentada a tela:

![](images/NewItem1803.png)

Tela Devolução Cliente Tipo de Documento.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais.

## Como faz?

1. 4. É necessário também informar qual o cliente cadastrado que corresponderá ao Consumidor Final. Para isso deve-se informá-lo nos Parâmetros Filiais.

Será apresentada a tela:

![](images/NewItem1804.png)

Tela Parâmetros Filiais.

## Onde faz?

1. 5. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Devoluções Vendas.

## Como faz?

1. 6. Para carregar um documento de Cupom Fiscal é necessário preencher todas as informações do cabeçalho do documento.

- Na guia Item Produto pressione o botão Ações > Carregar Itens Cupom Fiscal.

- Selecione o documento de cupom fiscal que será carregado na Devolução Cliente.

- Pressione o botão Ctrl + Clique para selecionar o documento.

- Pressione o botão Ações > Transportar.

Nota Marcar todos

- Pressione o botão Ações > Fechar

- Pressione o botão de ![](images/NewItem258.png) para concluir o documento.

Nota O mesmo acontece no caso de uso Nota Remessa Saída.

## Onde faz?

1. 7. Acessar o menu Automação Comercial > Cupom Fiscal > Consultar Cupom Fiscal.

## Como faz?

1. 8. Além disso, no caso de uso Consultar Cupom Fiscal foi criado uma rotina ao acionar a ação Gerar Nota Fiscal que verifica se o Cupom Fiscal que será gerado para a Nota de Remessa é de um Consumidor Final. Caso seja, irá aparecer na tela um campo para selecionar qual o cliente que será utilizado na Nota de Remessa a ser gerada.

Será apresentada a tela:

![](images/NewItem259.png)

Tela Cupom Fiscal.
