# Geração de Entrada de Produção na Integração das Notas de Venda

![](lib/NewItem2637.png)

## Introdução

Criada nova integração Ordem de Produção Vendas. Nestá integração deve-se informar um Tipo de Geração e um Tipo de Documento de Entrada de Produção.

Ao gerar um novo documento de Nota Fiscal de Vendas para o tipo de documento configurado, é gerado automaticamente uma Entrada de Produção com os itens do pedido que contenham composição.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais >Tipos de Documentos > Vendas > Notas fiscais.

## Como faz?

1. 2. A cada integração do Documento Nota Fiscal de Vendas, uma entrada de produção será gerada com uma ocorrência de geração. As ocorrências e entradas de produção serão apagadas juntamente com a integração do documento e novos registros serão gravados a cada integração.

A integração de uma Nota de Venda com situação Cancelada não efetuará nenhuma execução tanto de integração, quanto ocorrência ou entrada de produção.

Será apresentada a tela:

![](images/NewItem283.png)

Tela Nota Venda Tipo de Documento.
