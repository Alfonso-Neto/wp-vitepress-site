# Retorno Bancário

![](lib/NewItem2637.png)

## Introdução

Realizada implementação do parâmetro chamado Realiza Retorno Bancário Sem Informar Conta.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais > Financeiro > Cobrança Bancária.

## Como Faz?

1. 2. Neste caso de uso foi implementado o parâmetro Realiza Retorno Bancário Sem Informar Conta.

Será apresentada a tela:

![](images/NewItem2180.png)

Tela Parâmetros Filiais.

## Onde Faz?

1. 3. Acessar o menu Financeiro > Operações Bancárias > Cobrança Bancária > Receber Retorno.

## Como Faz?

1. 4. Quando marcado o parâmetro acima, o sistema vai habilitar neste caso de uso um campo para informar o arquivo de retorno, ou seja, o usuário informará somente o arquivo de retorno sem precisar informar a conta bancária.

Será apresentada a tela:

![](images/NewItem2181.png)

Tela Recebimento Retornos.

## Nota

A tela acima será apresentada somente no caso do parâmetro por filial estiver configurado, sendo assim, apenas uma filial poderá estár selecionada no M3 Corporativo. Lembrando também que com a nova funcionalidade, apenas o arquivo de retorno será de preenchimento obrigatório.

## Como Faz?

1. 5. Ao selecionar o arquivo, e clicar no botão ![](images/NewItem2182.png), o cabeçalho do arquivo de retorno de remessa será analisado para identificação da conta bancária, e logo em seguida será apresentada uma mensagem de confirmação do usuário, solicitando se deseja realmente receber o retorno na Conta Bancária encontrada.

A conta bancária será buscada no arquivo levando em consideração os dados enviados pela própria remessa de cobrança pelo M3 ao banco.
