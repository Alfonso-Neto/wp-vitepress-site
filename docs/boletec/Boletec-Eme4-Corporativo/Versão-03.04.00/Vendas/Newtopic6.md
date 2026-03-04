# Conferência Nota Fiscal - Produtos com Lote

![](lib/NewItem2637.png)

Conferência Nota Fiscal - Produtos com Lote

Na Rotina de [Controle de Conferência de Produtos na emissão da Nota Fiscal](../../../Módulos/Vendas/ControledeConferenciadeProdutosn.md) incluída a opção de conferência de lote. Com está nova opção, caso no pedido não for informado o lote, ao carregar para a Nora o pedido de venda, os lote serão carregados de forma automática, trazendo de que irá vencer primeiro, até o ultimo.

Configurações

Caminho da Tela : Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais

Parte Documento > Item Produto > Digitação Rápida , marcar a opção [ Lote ]

Utilização

Caminho da Tela : Vendas >Notas Fiscais >Registrar Notas Fiscais de Venda

Ao carregar o pedido, caso não houver lote informado no item do pedido, o sistema busca os lotes com vencimentos mais antigos, no exemplo abaixo o item  possuía 19 peças, sendo que existia saldo em dois lotes diferentes.  Se no momento da conferência, o usuário selecionar um lote diferente, será adicionado uma nova linha, e diminuído a 1 quantidade, do campo [ Quantidade Original ] de um dos lotes sugeridos pelo sistema, para poder fechar com a quantidade informada no pedido de venda

![](images/NFConfLote.png)

Ao informar o código de barras do produto, quando o produto possuir lote, será aberto uma tela para selecionar o lote da separação

![](images/NFConfLote2.png)
