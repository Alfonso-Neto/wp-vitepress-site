# Comissão Recebimento

![](lib/NewItem2637.png)

52096

## Introdução

Realizada implementação que permite configurar a comissão de representantes específicos para o recebimento.

1. 1. Acessar o menu Elementos Fundamentais > Relacionamentos > Representantes.

## Como Faz?

1. 2. Neste caso de uso foi implementado o parâmetro % Comissão Liberado no Recebimento, ao preencher este campo, será calculado automaticamente o campo % Comissão Liberado no Faturamento e vice versa.

Será apresentada a tela:

![](images/NewItem2102.png)

Tela Representantes.

## Nota

Ao lançar um documento que gere comissão, será levado em consideração o novo parâmetro. Só vai ocorrer para os representantes onde esse novo percentual estiver maior do que zero. Do contrário vai continuar assumindo a configuração do tipo de documento.
