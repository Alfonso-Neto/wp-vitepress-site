# Vencimento Parcelas CRE/CPA

![](lib/NewItem2637.png)

## Introdução

Implementado parâmetro por empresa - Financeiro - Consistir parcela CRE com vencimento superior a (dias): para tratar no parcelamento dos documentos de venda e receita para não permitir que seja feito parcelamento com vencimento a partir da data atual com vencimento superior ao novo parâmetro criado.

Implementado parâmetro por empresa - Financeiro - Consistir parcela CPA com vencimento superior a (dias): para tratar no parcelamento dos documentos de compra e despesa para não permitir que seja feito parcelamento com vencimento a partir da data atual com vencimento superior ao novo parâmetro criado.

Consistência citada acima também deverá ser efetuada nos casos de uso que permitem ao usuário alterar ou prorrogar o vencimento da parcela CRE/CPA.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Financeiro > Financeiro.

## Como faz?

1. 2. Primeirámente deve-se configurar a quantidade de dias nos Parâmetros Empresa Financeiro nos campos Consistir parcela CPA Vencimento superior a (dias) e Consistir parcela CRE Vencimento superior a (dias).

Será apresentada a tela:

![](images/NewItem750.png)

Tela Parâmetros Empresa.

## Como faz?

1. 3. Com os parâmetros acima ligados, na geração de documentos que geram Parcelas CPA/CRE ou nos casos de uso de Prorrogação de Vencimentos será efetuada a consistência.

Será apresentada a tela:

![](images/NewItem751.png)

Tela Erro.
