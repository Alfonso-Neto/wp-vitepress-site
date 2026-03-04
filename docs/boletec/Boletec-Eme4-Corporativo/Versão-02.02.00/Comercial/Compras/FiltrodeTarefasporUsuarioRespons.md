# Filtro de Tarefas por Usuário Responsável

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que reutilização da Requisição de Compras ao Cancelar a Ordem de Compras vinculada a ela.

## Onde Faz?

## 1.1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Compras > Compras.

## Como Faz?

1. 2. Neste caso de uso foi implementado o campo chamado Ao Cancelar Ordem de Compra com as seguintes opções.

- Manter Requisição Cancelada: Segue fluxo normal que atualmente executa, ou seja, cancela a requisição após o cancelamento da Ordem de Compras.

- Reabrir Requisição: Reabre a Requisição de Compras (Situação Aberta) ao cancelar a Ordem de Compras.

- Solicita Clonagem Requisição: No momento do cancelamento de uma Ordem de Compras ou itens de uma Ordem de Compras (Parcial), caso a Ordem de Compras tenha sido gerada de uma Requisição de Compras, será apresentada uma mensagem ao usuário questionando se deseja clonar automaticamente a requisição de compras (que gerou a Ordem) após o cancelamento da Ordem para ser utilizada posteriormente.

Será apresentada a tela:

![](images/NewItem1430.png)

Tela Parâmetros Empresa.

## Nota

O caso de uso de cancelamento de Ordens de Compras ou de Itens Ordem de Compras.

Acessar o menu Compras > Ordens de Compra > Cancelar Ordens de Compras.

Acessar o menu Compras > Ordens de Compra > Cancelar Item Ordem Compra.
