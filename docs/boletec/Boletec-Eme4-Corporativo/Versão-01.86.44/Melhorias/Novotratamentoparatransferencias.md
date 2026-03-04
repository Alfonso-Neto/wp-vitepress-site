# Novo tratamento para transferências entre filiais

![](lib/NewItem2637.png)

## Introdução

Alterada a rotina de transferência entre filiais para os casos em que o documento de entrada é lançado automaticamente pelo M3.

O sistema anteriormente lançava a Nota Fiscal de entrada no momento em que era confirmado a nota fiscal de saída. Caso a nota de saída fosse cancelada ou inutilizada, o sistema não ajustada a nota fiscal de entrada.

Com o novo tratamento criado, o sistema irá fazer as movimentações da nota de entrada quando passar pela movimentação de estoque de saída. No caso quando for efetuado o cancelamento ou inutilização da nota de saída, o sistema irá excluir o documento de entrada.

Foram ajustados o tratamento quando alterada a quantidade do produto, para também atualizar o documento de entrada.

A única configuração necessária para o sistema tratar está nova forma de integração, é configurar no tipo de documento a integração de estoque.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Estoque > Saída Transferência Estoque Filial.

## Como Faz?

1. 2. Acessar a aba "Integrações".

- Marcar a integração "Estoque".

- Forma de Integração "Automática".
