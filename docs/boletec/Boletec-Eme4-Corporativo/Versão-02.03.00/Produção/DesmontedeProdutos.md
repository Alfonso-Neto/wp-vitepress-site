# Desmonte de Produtos

![](lib/NewItem2637.png)

1237

## Introdução

Com o objetivo de retornar os insumos de produtos acabados, foi criado o desmonte de produtos, o qual retorna os insumos para os estoques, no software M3 Corporativo.

## Primeiros passos

Nestá seção, estárá descrito a configuração e o funcionamento das opções relativas ao desmonte de produtos, dentro do software M3 Corporativo.

## Configuração do Tipo de Documento para Desmonte de Produtos

Caminho da Tela: Elementos Fundamentais > Tipos de Documentos > Produção > Desmonte de Produtos

Pré-requisito: Para listar o estorno no desmonte, é necessário que haja integração ”Estoque produção”, sendo a opção habilitada em Integração Documento – Estoque Produção.

Como Configurar: O novo padrão de documento deverá possuir integração com Estoque Produção para efetuar a baixa de estoque do item produzido e entrada de estoque das suas composições, conforme imagem ilustrativa abaixo.

![](images/NewItem2399.png)

## Registrar Desmonte de Produtos

Caminho da Tela: Produção > Registrar Desmonte de Produtos

Como Configurar: Está opção tem por objetivo estornar os insumos relativos a um produto acabado.

![](images/NewItem2398.png)

Será possível carregar produtos de uma ordem de produção, que garante precisão no processo de digitação dos itens. Para isto, clique no botão Ações – Carregar Itens Ordem Produção.

![](images/NewItem2397.png)

## Estornar Desmonte de Produtos

Caminho da Tela: Produção > Estornar Desmonte de Produtos

Pré-requisito: Possuir um desmonte de produto realizado.

Como Configurar: Está opção tem por objetivo a reversão do desmonte de produtos. Ao executar está ação, o M3 Corporativo irá retornar a situação inicial do estoque dos produtos.

![](images/NewItem2396.png)

A situação do item do documento de desmonte estárá como “Estornado” e será registrado um log com data, hora e usuário que realizou o caso de uso.

![](images/NewItem2395.png)
