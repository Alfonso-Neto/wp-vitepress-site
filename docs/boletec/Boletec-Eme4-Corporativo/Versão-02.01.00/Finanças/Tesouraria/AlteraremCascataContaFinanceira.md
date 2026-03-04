# Alterar em Cascata Conta Financeirá

![](lib/NewItem2637.png)

## Introdução

Realizada implementação de uma função que ao modificar as Ordens de Compra, o sistema funcione da seguinte forma. Ordem Compra de Serviço. Ao alterar os dados de serviço e conta financeirá, o sistema deve alterar em cascata Cotação de Compra e Solicitação de Serviços o vinculo com Conta Financeirá e Serviço.

Ordem Compra de Produto. Ao alterar os dados de conta financeirá, o sistema deve alterar em cascata Cotação de Compra, Requisição de Compra e Requisição de material o vinculo com Conta Financeirá.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Compras > Ordens Compra.

## Como Faz?

1. 2. Foi implementado neste caso de uso o parâmetro chamado Alterar em Cascata Alterações Conta Financeirá.

Será apresentada a tela:

![](images/NewItem1628.png)

Tela Ordem Compra.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Compras > Ordens Compra.

## Como Faz?

1. 4. Neste caso de uso foram implementado os parâmetros chamados Alterar em Cascata Alterações Conta Financeirá e Alterar em Cascata Alterações Serviços.

Será apresentada a tela:

![](images/NewItem1629.png)

Tela Ordem Compra.

## Como Faz?

1. 5. Após efetuar a alteração de Serviço ou Conta Financeirá de uma Ordem de Compra que se originou de outros documento Cotação de Compra, Solicitação de Serviços, Requisição de Compra e Requisição de material será efetuado alteração em cascata do Serviço e Conta Financeirá dos documentos origem.

- Ao ser alterado o campo Conta Financeirá no item produto da ordem de compra, o sistema irá alterar a conta financeirá em cascata Cotação de Compra, Requisição de Compra e Requisição de material.

- Para cada alteração do campo Conta Financeirá da ordem de compra, será enviado um e-mail para o usuário que digitou o respectivo documento Cotação de Compra, Requisição de Compra e Requisição de material, informando que foi alterado o campo em questão.

- Ao ser alterado o campo Conta Financeirá ou o Serviço no item serviço da ordem de compra, sistema irá alterar em cascata Cotação de Compra e Solicitação de Serviços.

- Para cada alteração dos campos Conta Financeirá ou Serviço da ordem de compra, será enviado um e-mail para o usuário que digitou o respectivo documento Cotação de Compra e Solicitação de Serviços, informando que foi alterado o campo em questão.

- Segue exemplo de e-mail após alteração de conta financeirá de Ordem de Compras de Produtos:

Será apresentada a tela:

![](images/NewItem1630.png)

Tela Alteração de Conta Financeirá.

## Nota

Será gravada uma ocorrência de envio de e-mail nos itens ordem compra serviço e produto para saber se o e-mail foi enviado com sucesso ou não. O campo das ocorrências estárá disponível no detalhamento dos itens ao Mostrar Detalhes.
