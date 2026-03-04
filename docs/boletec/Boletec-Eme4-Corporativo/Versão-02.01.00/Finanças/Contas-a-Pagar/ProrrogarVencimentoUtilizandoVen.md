# Prorrogar Vencimento Utilizando Vencimento Fixo

![](lib/NewItem2637.png)

## Introdução

Realizada implementação para ser alterada a rotina de prorrogação de vencimento das parcelas provenientes do acompanhamento de entrega para considerar os dias do vencimento das condições especiais do cadastro do cliente.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como Faz?

1. 2. Ao executar a prorrogação dos vencimentos pela ação do acompanhamento de entrega, a rotina irá respeitar este parâmetro no cálculo do vencimento.

Será apresentada a tela:

![](images/NewItem2145.png)

Tela Clientes.

## Onde Faz?

1. 3. Acessar o menu Vendas > Notas Fiscais de Venda > Acompanhamento de Entrega.

## Como Faz?

1. 4. Realizada alteração na rotina de prorrogação de vencimento de títulos do caso de uso Acompanhamento de Entrega para considerar os vencimentos fixos do cliente.

Será apresentada a tela:

![](images/NewItem2146.png)

Tela Acompanhamento de Entrega.

## Nota

Ao registrar uma Ocorrência de Acompanhamento de Entrega com o parâmetro Finalizar e com o parâmetro Vencimento a Partir da Entrega marcado, o sistema já efetua a alteração dos vencimentos das Parcelas do documento e das Parcelas CRE de acordo com o acréscimo de dias entre as datas de Vencimento das Parcelas e a Data de Entrega da ocorrência criada e atualiza as datas de vencimento tanto das parcelas do documento quando das Parcelas CRE.

A partir destá nova implementação, caso o cliente utilize vencimentos fixos, as datas descritas serão alteradas para seu dia fixo configurado.

- Por exemplo, no caso da imagem acima onde a Data de Emissão do Documento era 28/03 e a Data de Entrega foi configurada para 20/04, a nova data seria recalculada de acordo com a postergação ou antecipação dos Vencimentos Fixos do Cliente a partir do dia 20/04.
