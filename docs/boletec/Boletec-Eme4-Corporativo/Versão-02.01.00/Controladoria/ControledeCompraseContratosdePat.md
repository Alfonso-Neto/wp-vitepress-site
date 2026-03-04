# Controle de Compras e Contratos de Patrimônio

![](lib/NewItem2637.png)

## Introdução

Realizada implementação dentro do Produto chamada Composição Produto. Nessa parte será possível cadastrar uma composição por fornecedor e / ou uma genérica. Dentro do caso de uso de registrar nota fiscal será criada uma nova ação de transportar chamada Carregar Composição Itens Ordem Compra. Essa opção será semelhante ao Carregar Itens Ordem Compra, sendo que quando existirem composições para o produto da Ordem o sistema vai verificar se existe uma composição específica para o fornecedor da nota, e nesse caso inserir apenas os itens específicos desse fornecedor, caso contrário irá inserir os itens que estão na composição e não tem vínculo com nenhum fornecedor.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Produtos > Famílias Produtos.

## Como Faz?

1. 2. Primeiro se deve cadastrar as composições de cada fornecedor e quanto desejado uma genérica, sem selecionar o fornecedor.

Será apresentada a tela:

![](images/NewItem1103.png)

Tela Família Produtos Ativo.

## Onde Faz?

1. 3. Acessar o menu Compras > Cotações de Compras > Registrar Cotação Compra.

## Como Faz?

1. 4. Neste caso de uso foi implementado o parâmetro Produto Fornecedor.

Será apresentada a tela:

![](images/NewItem1104.png)

Tela Cotação Compra.

## Nota

Ao transportar os itens da Cotação de Compra para a Ordem de Compra pelos casos de uso Compras > Cotações de Compras > Gerar Ordens de Compra ou Compras > Ordens de Compra > Registrar Ordens de Compras, se o campo Produto Fornecedor estiver preenchido o M3 irá levar o Produto do Fornecedor e não o da Cotação.

## Onde Faz?

1. 5. Acessar o menu Compras > Cotações de Compras > Registrar Cotação Compra.

## Como Faz?

1. 6. Implementado os campos TIR, Indexador, Meses Comparação e % Red. Comparação que em conjunto com o número de Parcelas do parcelamento irão calcular os valores da Taxa Real de Juros e do VPL.

Será apresentada a tela:

![](images/NewItem1105.png)

Tela Cotação Compra.

## Onde Faz?

1. 7. Acessar o menu Compras > Cotações de Compras > Avaliar Cotações por Produto / Serviço.

## Como Faz?

1. 8. Implementado os campos TIR, Indexador, Meses Comparação e % Red. Comparação que em conjunto com o número de Parcelas do parcelamento irão calcular os valores da Taxa Real de Juros e do VPL.

Será apresentada a tela:

![](images/NewItem1106.png)

Tela Avaliar Cotações por Produto / Serviço.

## Onde Faz?

1. 9. Acessar o menu Compras > Notas Fiscais > Registrar Notas Fiscais de Compras.

## Como Faz?

1. 10. Dentro dos documentos de Contratos de Compra foram criadas as novas partes Conferência Notas Fiscais Contrato e Notas Fiscais do Contrato.

Será apresentada a tela:

![](images/NewItem1107.png)

Tela Documento Contrato Compra.

## Onde Faz?

1. 11. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais > Integração Documento.

## Como Faz?

1. 12. Implementado o parâmetro Leasing dentro de Parâmetros Integração Patrimônio que quando marcado irá zerar o valor dos bens na integração do Patrimônio.

Será apresentada a tela:

![](images/NewItem1108.png)

Tela Nota Compra.
