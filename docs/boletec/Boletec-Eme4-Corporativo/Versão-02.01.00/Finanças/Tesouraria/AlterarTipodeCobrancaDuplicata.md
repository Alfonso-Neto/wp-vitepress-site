# Alterar Tipo de Cobrança Duplicata

![](lib/NewItem2637.png)

## Introdução

No caso de Uso: Financeiro > Receitas > Manutenção Duplicata Receitas > Alterar Duplicata, é permitido alterar o tipo de cobrança e o sistema não registra LOG com usuário, data e hora da alteração.

No caso de Uso: Financeiro > Receitas > Emitir Boletos, ao emitir o boleto, o sistema gera uma ocorrência na parcela CRE com informações de usuário, data e hora da emissão. Nessa mesma ocorrência pode informar o tipo de cobrança que foi utilizado. Assim temos a real certeza que foi impresso corretamente, e eliminar as possibilidades de identificar a causa do problema.

## Onde Faz?

## 1.1. Acessar o menu Financeiro > Receitas > Manutenção Duplicata Receita > Alterar Duplicata.

## Como Faz?

## 1.2. Ao alterar o Tipo de Cobrança e efetuar a confirmação, foi implementada nova ocorrência de alteração Tipo Cobrança.

Será apresentada a tela:

![](images/NewItem804.png)

Tela Parcelas.

## Onde Faz?

1. 3. Acessar o menu Financeiro > Receitas > Emitir Bloquetos.

## Como Faz?

1. 4. Ao efetuar a emissão de um bloqueto, na ocorrência de emissão foi adicionado o nome do Tipo de Cobrança no campo histórico.

Será apresentada a tela:

![](images/NewItem805.png)

Tela Emitir Bloquetos.

## Nota

O Tipo de Cobrança levado para o histórico é o informado no caso de uso de Impressão, porém se não for informado levará o Tipo de Cobrança da Parcela CRE.

## Onde Faz?

1. 5. Acessar o menu Financeiro > Receitas > Consultar Títulos.

## Como Faz?

1. 6. Quando for preenchido o Tipo de Cobrança do caso de uso Impressão, o Tipo de Cobrança da Parcela CRE é alterado, e assim gerará uma ocorrência de alteração Tipo de Cobrança também.

Será apresentada a tela:

![](images/NewItem807.png)

Tela Consultar Títulos.
