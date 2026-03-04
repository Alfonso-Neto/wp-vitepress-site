# Despesas de Cartório na Parcela CRE

![](lib/NewItem2637.png)

1533 / 634

## Introdução

Com o objetivo de adicionar o valor das despesas com cartório, o M3 Corporativo conta com um campo para que seja alimentada está informação, não sendo calculado no valor da receita, sendo apenas informativo como ocorre com Multa e Juros

## Funcionamento

Nestá seção, estárão os passos para que seja possível a inclusão da despesa cartório na parcela CRE e ocorrências CRE.

## Alterar Mora/Multa/Desc. Condic. Duplicatas

Caminho da Tela: Financeiro > Receitas > Manutenção Duplicatas Receitas > Alterar Mora/Multa/Desc. Condic. Duplicatas

Como Configurar: Foi criado um novo campo “Despesa Cartorária” no caso de uso.

![](images/NewItem2492.png)

## Alterar Tipo de Cobrança

Caminho da Tela: Financeiro > Receitas > Manutenção Duplicatas Receitas > Alterar Tipo de Cobrança Duplicata

Como Configurar: Neste caso de uso também poderá ser informado a Despesa Cartorária, quando informado o Tipo de Cobrança "Protesto".

![](images/NewItem2494.png)

Ao confirmar a ocorrência acima com Despesa Cartorária informada, será gerada uma ocorrência de alteração de Mora/Multa/Desc. Duplicata, que por sua vez alterará o campo na Parcela CRE. Ao excluir está ocorrência (Alteração de Mora/Multa/Desc. Duplicata), o campo Despesa Cartorária será zerado tanto da ocorrência de alteração de tipo de cobrança quanto da parcela CRE.

Caso seja alterado novamente o tipo de cobrança diferente de Protesto, sistema não irá zerar o campo Despesa Cartorário da parcela, ou seja, irá manter a despesa conforme informando anteriormente.

## Consulta Títulos

Caminho da Tela: Financeiro > Receitas > Consultar Títulos

Como Configurar: O valor lançado em Despesa Cartorária será exibida na listagem conforme imagem abaixo.

![](images/NewItem2493.png)
