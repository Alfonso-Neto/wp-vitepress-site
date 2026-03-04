# Geração Automática da Numeração Lote

![](lib/NewItem2637.png)

## Introdução

Realizada implementação fazendo com que o sistema gere automaticamente o código do lote nos documentos de notas de compras e recebimentos físicos quando o produto possuir lote.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais.

## Como Faz?

1. 2. Implementado o parâmetro Tipo de Numeração do Lote nos casos de uso de nota de compra e recebimento físico.

Será apresentada a tela:

![](images/NewItem850.png)

Tela Nota Compra.

## Onde Faz?

1. 3. Acessar o menu Compras > Notas Fiscais > Registrar Notas Fiscais de Compra.

## Como Faz?

1. 4. Implementado campo Numeração Automático Lote, para que somente determinados produtos o gere a numeração. Este campo somente poderá ser marcado caso a família deste produto esteja marcado o parâmetro Utiliza Lote.

Ao informar o produto na nota de compra ou recebimento físico, sistema bloqueará o campo Código Lote para que ao confirmar este documento sistema gere automaticamente este código. O campo Fabricação Lote será sugerido pelo sistema com o campo Data Entrada da nota de compra. O campo Validade Lote deverá ser informada pelo usuário.

Será apresentada a tela:

![](images/NewItem851.png)

Tela Nota Compra.
