# Data de Finalização Ordem Serviço

![](lib/NewItem2637.png)

## Introdução

Implementado campo na Ordem de Serviço chamado Data Finalização.

## Onde Faz?

1. 1. Acessar o menu Ordens de Serviço > Registrar Ordens de Serviço.

## Como Faz?

1. 2. No caso de uso utilizado para finalizar as Ordens de Serviço foi implementado o campo chamado Data Finalização. Nesse campo foi ajustado para que ao abrir o caso de uso, o sistema jogue a data atual. Ao finalizar a Ordem de Serviço o sistema irá procurar pela data mais recente das ocorrências dos itens serviços da Ordem. Caso essa data exista o sistema irá jogar a mesma no novo campo chamado Data Finalização na Ordem de Serviço. Caso a Ordem não tenha ocorrências o sistema irá jogar a data atual.

Será apresentada a tela:

![](images/NewItem901.png)

Tela Ordem Serviço.

## Nota

O mesmo parâmetro é encontrado no caso de uso Ordens de Serviço > Finalizar Ordem Serviço.
