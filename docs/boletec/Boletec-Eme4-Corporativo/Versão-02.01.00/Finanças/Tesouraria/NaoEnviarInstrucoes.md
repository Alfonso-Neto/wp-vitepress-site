# Não Enviar Instruções

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite filtrar Parcelas CRE nas remessas de cobrança quando o cliente não envia instrução de protesto.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Financeiro > Financeiro.

## Como Faz?

1. 2. Neste caso de uso foi implementado o parâmetro Verificar Não Envio de Protesto Cliente.

Será apresentada a tela:

![](images/NewItem874.png)

Tela Parâmetros Empresa.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como Faz?

1. 4. E no grid das Condições Especiais implementado parâmetro Não Enviar Instrução de Protesto.

Será apresentada a tela:

![](images/NewItem875.png)

Tela Clientes.

## Nota

Com o parâmetro acima marcado, ao efetuar uma inclusão de Remessa de Cobrança Bancária e efetuar o envio da remessa, ao gerar o .txt de remessa, as parcelas em que os clientes de suas movimentações financeirás estiveram com sua condição especial de Não Enviar Instrução de Protesto marcada, não será enviada instrução ou código de protesto.

## Onde Faz?

1. 5. Acessar o menu Financeiro > Receitas > Manutenção Duplicatas Receitas > Alterar Duplicata.

## Como Faz?

1. 6. O parâmetro Não Enviar Instrução de Protesto do Cliente é atribuído a um campo com o mesmo nome Não Enviar Instrução de Protesto que está na Parcela CRE para ser levado para a geração da remessa, assim caso seja requerida a alteração do campo após gerar a Parcela CRE, basta acessar o caso de uso Alterar Duplicatas.

Será apresentada a tela:

![](images/NewItem876.png)

Tela Parcelas.
