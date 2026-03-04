# Atualização de Estoque CFOP

![](lib/NewItem2637.png)

## Introdução

O primeiro campo se chama Utiliza Fórmula para Texto Fiscal, e o outro campo é Fórmula Texto Fiscal.

Criado nova tabela para guardar os campos possíveis da fórmula, que inicialmente serão os campos de base e valor dos impostos.

No evento Verificar Atualização da parte outros dados deverá ser resolvido a fórmula e concatenado as informações com as informações já

possivelmente preenchidas neste campo.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas/Compras > Nota de Vendas/Compras.

## Como faz?

1. 2. Foi criado o parâmetro Utiliza Fórmula para o Texto Fiscal nas configurações do tipo de documento.

Será apresentada a tela:

![](images/NewItem91.png)

Tela Nota Compra.

## Nota

Com o parâmetro habilitado acima, a partir das variáveis e textos atribuídos ao campo Fórmula Texto Fiscal será calculado e atribuído o devido texto ao Texto Fiscal da aba Outros Dados do Documento.

Será apresentada a tela:

![](images/NewItem91.png)

Tela Nota Compra.

Utilizando a implementação acima, não será mais atribuído o Texto Fiscal dos Produtos para o Texto Fiscal encontrado na aba Outros Dados.
