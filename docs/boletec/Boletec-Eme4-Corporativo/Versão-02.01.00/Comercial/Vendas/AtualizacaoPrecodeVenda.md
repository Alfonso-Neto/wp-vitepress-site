# Atualização Preço de Venda

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite atualizar os preços dos produtos da lista de preço, a partir da entrada dos produtos seguindo a regra de formação de preço de vendas.

## Onde faz?

## 1.1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais.

## Como faz?

1. 2. Implementado o parâmetro Habilitar Permissão Atualização Preço Venda no tipo de documento nota de compra.

Será apresentada a tela:

![](images/NewItem773.png)

Tela Nota Compra.

## Nota

Com este parâmetro marcado, sistema irá fazer uma pergunta ao usuário, na gravação da nota de compra, se o mesmo deseja atualizar os preços dos produtos destá nota de compra. Se o usuário marcar que não, sistema irá gravar uma ocorrência no documento com o usuário, data e hora informando que o mesmo não atualizou o preço dos produtos.

## Onde faz?

## 1.3. Acessar o menu Compras > Notas Fiscais > Registrar Notas Fiscais de Compra.

## Como faz?

1. 4. Caso o usuário marcar que sim, o sistema irá abrir uma tela com os produtos da nota de compra. Nestá tela o usuário terá que informar a lista de preço e o item tabela que se deseja para que os produtos sejam atualizados. Após informar isto, o sistema irá mostrar o Preço Atual e o Preço Novo.

Será apresentada a tela:

![](images/NewItem775.png)

Tela Atualização de Preço.

## Onde faz?

## 1.5. Acessar o menu Vendas > Administração de Preços > Registrar Listas Preços.

## Como faz?

1. 6. Quando confirmado, o sistema irá pegar estes produtos e irá atualizar o preço dos mesmos, utilizando com o campo Preço Novo. Na lista de preço escolhida para atualização, então o sistema irá gravar uma ocorrência de atualização de preço.

Será apresentada a tela:

![](images/NewItem776.png)

Tela Registrar Listas Preços.

## Nota

Caso necessário que seja desfeita a atualização de preço, foi implementada a ação Desfazer Atualização Preço Venda no campo da nota de compra. Quando acionada está ação, sistema irá voltar o preço dos produtos da nota de compra com o último preço da ocorrência de alteração de preço da lista. E também irá gravar um log no documento com está ação.
