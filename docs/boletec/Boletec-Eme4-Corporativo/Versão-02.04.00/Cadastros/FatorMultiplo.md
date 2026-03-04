# Fator Multiplo

![](lib/NewItem2637.png)

8498 / 8331

## Introdução

Com o objetivo de restringir a quantidade mínima de produtos nas operações que envolvam estoque, é possível utilizar o fator múltiplo. Este fator múltiplo possibilitará operações no papel compras, vendas e estoques.

## Primeiros passos

Nestá seção, estárão os passos necessários para a preparação para uso do fator múltiplo aos produtos, dentro do software M3 Corporativo.

## Parâmetros do Usuário

Caminho da Tela: Elementos Fundamentais > Configurações Gerais > Parâmetros Usuário

Como Configurar: Foi criado um novo parâmetro “Consiste Fator Múltiplo” na aba Geral.

![](images/NewItem2496.png)

O comportamento é alterado de acordo a opção selecionada.

- Bloqueado: O sistema M3 Corporativo não permitirá confirmar o item do lançamento.

- Liberado: O sistema M3 Corporativo não restringirá o item do lançamento.

- Consiste: O sistema M3 Corporativo exibe uma mensagem de advertência e permite gravação do item do lançamento.

## Cadastro de Produtos

Caminho da Tela: Elementos Fundamentais > Produtos > Famílias Produtos

Como Configurar: Basta informar no papel desejado, dentro das Unidades, o fator múltiplo desejado, informando no campo Fator Quantidade. Na imagem abaixo, está sendo demonstrado no papel Compras, sendo possível vincular no papel Estoque e papel Vendas.

![](images/NewItem2499.png)

## Funcionamento

A rotina está homologada para funcionar para as seguintes operações: Requisição de Compras, Nota Fiscal de Compras, Devolução de Fornecedor, Recebimento Físico, Transferência Interna de Estoque, Devolução de Cliente, Remessa de Entrada, Remessa de Saída, Retorno de Entrada, Retorno de Saída e Pedido de Remessa.

Com isso, ao realizar a gravação de um item que possua a configuração acima demonstrada, será exibida uma mensagem ao usuário, conforme a demonstrada abaixo.

![](images/NewItem2498.png)
