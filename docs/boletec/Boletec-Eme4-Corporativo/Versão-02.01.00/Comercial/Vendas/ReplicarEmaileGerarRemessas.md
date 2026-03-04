# Replicar E-mail e Gerar Remessas

![](lib/NewItem2637.png)

## Introdução

Implementado parâmetro que é possível configurar qual e-mail será replicado e para qual será replicado.

Realizada implementação que permite informar a condição de parcelamento com as opções de Primeiro Dia Vencimento, Dias Entre Parcelas e Quantidade de Parcelas na geração de NF dos Cupons Fiscais. Ao selecionar os CFs, também se deve exibir, no rodapé da tela, o total líquido dos CFs selecionados.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como Faz?

1. 2. Atendendo a questão de replicação de e-mails das identificações,  foram implementado o parâmetro Replicar E-mail.

Será apresentada a tela:

![](images/NewItem961.png)

Tela Parâmetros Empresa.

## Nota

Os parâmetros acima serão utilizados para saber se deve replicar o e-mail cadastrado, qual o tipo de e-mail a ser cadastrado que será duplicado e os tipos de E-mail que serão gerados / replicados automaticamente com o endereço original.

## Onde Faz?

1. 3. Acessar o menu Automação Comercial > Cupom Fiscal > Consultar Cupom Fiscal.

## Como Faz?

1. 4. Para atender a questão de somatório de Valor Líquido dos Cupons Fiscais e dos parâmetros da Condição de Parcelamento foram implementado os seguintes campos.

Será apresentada a tela:

![](images/NewItem962.png)

Tela Cupom Fiscal.

## Nota

Ao gerar a Nota Fiscal, os dados parametrizados serão atribuídos ao Cabeçalho do Parcelamento.

## Onde Faz?

1. 5. Acessar o menu Automação Comercial > Cupom Fiscal > Consultar Cupom Fiscal.

## Como Faz?

1. 6. No campo Consultar Cupom Fiscal ao selecionar registros será efetuado somatório dos valores líquidos e mostrado em painel no rodapé do mesmo.

Será apresentada a tela:

![](images/NewItem963.png)

Tela Cupom Fiscal.
