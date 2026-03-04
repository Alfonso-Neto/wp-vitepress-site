# Valor Limite Crédito no Parcelamento

![](lib/NewItem2637.png)

## Introdução

Implementado tratamento no bloqueio Valor Limite de Crédito ao informar a condição de Parcelamento e registrar uma ocorrência de liberação com o nome do usuário que liberou.

## Onde faz?

## 1.1. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como faz?

1. 2. A informação referente ao valor de crédito está localizada no cadastro do cliente.

Será apresentada a tela:

![](images/NewItem1550.png)

Tela Clientes.

## Nota

Ao informar uma condição de parcelamento no pedido de venda, o sistema irá verificar a Situação do cliente sendo Normal, Valor Limite de Crédito e verificar se o valor está zerado ou é inferior ao Crédito Utilizado Pedido. Caso seja inferior, irá mostrar uma tela de liberação onde irá gerar uma ocorrência de liberação e o nome do usuário que liberou.

## Nota

Após confirmar o documento é possível verificar o registro da ocorrência de liberação nos detalhes do pedido.
