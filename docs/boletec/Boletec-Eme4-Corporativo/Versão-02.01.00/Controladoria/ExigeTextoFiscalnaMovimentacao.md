# Exige Texto Fiscal na Movimentação

![](lib/NewItem2637.png)

## Introdução

Necessita filtrar os Textos Fiscais também por Classificação Origem, e que caso não encontre o Texto Fiscal de determinado produto, deve gerar uma mensagem informativa ou uma mensagem que impeça a conclusão do processo.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributações Produtos.

## Como faz?

1. 2. É necessário selecionar umas das opções do parâmetro Exige Texto Fiscal na Movimentação.

- Este parâmetro intervirá nos filtros da Tributação do Item Produto ao filtrar um Texto Fiscal. Quando o parâmetro estiver selecionado como Bloqueia ou Consiste, será utilizada no filtro do Texto Fiscal a classificação origem da Tributação do Item Produto.

Será apresentada a tela:

![](images/NewItem459.png)

Tela Tributações Produtos.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Registrar Texto Fiscal Produto.

## Como faz?

1. 4. Para que o filtro funcione corretamente, deve-se registrar um Texto Fiscal com a Classificação Origem do item.

Será apresentada a tela:

![](images/NewItem460.png)

Tela Registrar Texto Fiscal Produto.

A partir dos parâmetros configurados, ao confirmar um item em Documentos de Nota Venda, caso não encontre Texto Fiscal pode-se gerar as seguintes consistências:

- Mensagem Informativa (Consistência): Exibe para o usuário informação que não existe texto fiscal para o produto e permite a conclusão da inserção do item documento.

- Mensagem de Erro (Bloqueio): Exibe para o usuário erro que não existe texto fiscal para o produto e não permite a conclusão da inserção do item documento.
