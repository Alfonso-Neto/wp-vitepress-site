# Vencimento Fixo por Condição Especial

![](lib/NewItem2637.png)

58747

## Introdução

Realizada implementação do campo Utiliza Vencimentos Fixos nas condições especiais do cliente. Quando configurado este parâmetro em Antecipar ou Postergar, o sistema irá habilitar o grid Vencimentos para informar os dias possíveis de vencimentos do cliente.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como Faz?

1. 2. Neste caso de uso foi implementado o campo Utiliza Vencimentos Fixos.

|  |  |
| --- | --- |
| Utiliza Vencimentos Fixos | •Antecipar: Será apresentado o grid para que sejam configurado os dias fixos dos vencimentos.  •Postergar: Será apresentado o grid para que sejam configurado os dias fixos dos vencimentos.  •Nenhum: Não será apresentado o grid dos Vencimentos. |

Será apresentada a tela:

![](images/NewItem2155.png)

Clientes.

## Onde Faz?

1. 3. Acessar o menu Vendas > Pedidos Vendas > Registrar Pedidos Vendas.

## Como Faz?

1. 4. Com a configuração realizada acima por cliente, ao serem calculadas as datas de vencimento das parcelas do documento, as datas fixas configuradas serão utilizadas nas parcelas.

Será apresentada a tela:

![](images/NewItem2156.png)

Tela Pedido Venda.

## Nota

Caso o dia configurado seja um dia inválido para o mês do vencimento, a data será ajustada. Por exemplo, no caso de configurar o dia 31 e o mês do vencimento for Fevereiro, o dia será alterado para o ultimo dia do mês em questão.

No caso de não existir data para postergação ou antecipação configurada, o mês será incrementado ou decrementado de acordo com um dia válido. Por exemplo, no caso de configurado apenas o dia 10 para postergação e a data de vencimento original foi calculada em dia 12/05, a nova data recalculada será 10/06.
