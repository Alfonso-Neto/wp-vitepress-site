# Exige Texto Fiscal

![](lib/NewItem2637.png)

## Introdução

Cliente tem a necessidade de filtrar os Textos Fiscais também por Classificação Origem, e que caso não encontre o Texto Fiscal de determinado produto, deve gerar uma mensagem informativa ou uma mensagem que impeça a conclusão do processo.

## Onde Faz?

1. 1. Acessar o menu Elem. Fund. > Impostos > Manut. Tributação Produtos > Tributação Produto (aba Classif. Trib. UF. na saída).

Será apresentada a tela:

![](images/NewItem2218.png)

## Nota

Este parâmetro intervirá nos filtros da Tributação do Item Produto ao filtrar um Texto Fiscal. Quando o parâmetro acima estiver selecionado como ‘Bloqueia’ ou ‘Consiste’, será utilizada no filtro do Texto Fiscal a classificação origem da Tributação do Item Produto.

## Como Faz?

1. 2. Para que o filtro funcione corretamente, deve-se registrar um Texto Fiscal com a Classificação Origem do item.

Será apresentada a tela:

![](images/NewItem1311.png)

Tela Registrar Texto Fiscal Produto.

## Como Faz?

1. 3. A partir dos parâmetros configurados acima, ao confirmar um item em Documentos de Nota Venda, caso não encontre Texto Fiscal pode-se gerar as seguinte consistências:

- Mensagem Informativa (Consistência): Exibe para o usuário informação que não existe texto fiscal para o produto e permite a conclusão da inserção do item documento.

Será apresentada a tela:

![](images/NewItem1309.png)

Tela Consistência.

- Mensagem de Erro (Bloqueio): Exibe para o usuário erro que não existe texto fiscal para o produto e não permite a conclusão da inserção do item documento.

Será apresentada a tela:

![](images/NewItem1310.png)

Tela Erro.
