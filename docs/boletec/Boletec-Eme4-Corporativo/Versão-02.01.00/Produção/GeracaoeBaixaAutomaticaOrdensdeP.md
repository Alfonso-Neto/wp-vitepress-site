# Geração e Baixa Automática Ordens de Produção Pelo Processo de Vendas

![](lib/NewItem2637.png)

## Introdução

Ao gerar um novo documento de Pedido Vendas para o tipo de documento configurado, é gerado automaticamente uma Ordem de Produção com os itens do pedido.

Com o parâmetro Gerar baixa automática Ordem de Produção estiver marcado, a Ordem de Produção gerada na integração será baixada automaticamente.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas.

## Como faz?

1. 2. Na Integração Documento dos tipos de documento Pedidos Vendas, foi implementado nova integração Ordem de Produção Vendas. Nestá integração deve-se informar um Tipo de Documento Ordem de Produção.

Será apresentada a tela:

![](images/NewItem567.png)

Tela Pedido Venda.

## Nota

No caso de exclusão de um pedido de venda em que sua Ordem de produção não esteja baixada, as ocorrências geradas e a Ordem de Produção serão excluídas normalmente. Caso ocorra da Ordem de Produção gerada a partir do pedido ja tiver sido baixada uma informação será mostrada ao usuário não deixando excluir a mesma. Uma ordem de produção gerada a partir de um Pedido de Vendas não poderá ser excluída, mostrando mensagem de informação ao usuário do número do pedido que originou a ordem.

## Nota

Um pedido somente poderá ser cancelado caso a ordem de produção já esteja baixada.

## Nota

A cada integração do Documento Pedido de Vendas, uma ordem de produção será gerada com uma ocorrência de geração. As ocorrências e ordens de produção serão apagadas juntamente com a integração do documento e novos registros serão gravados a cada integração.

A integração de um Pedido de Vendas com a situação Cancelada não efetuará nenhuma execução tanto de integração, quanto a ocorrência ou ordem de produção.

Caso o parâmetro Gerar baixa automática Ordem de Produção esteja marcado, no momento da integração do Pedido de Vendas, a Ordem de Produção já será baixada.
