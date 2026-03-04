# Pedido Remessa - Carregar Itens abaixo Estoque Máximo

![](lib/NewItem2637.png)

Pedido Remessa - Carregar Itens abaixo Estoque Máximo

Este novo recurso tem por objetivo criar um pedido de remessa, para solicitação de transferência entre filiais.

Na guia Item Produto > Ações Carregar Itens Abaixo do Estoque Máximo.

Caminho da Tela: Remessas >Pedidos Remessa>Registrar Pedidos Remessa

![](images/PedRemCarItensAbaixoEstoque.png)

Após acionar [ Carregar Itens Abaixo Estoque Máximo] , o painel ficará habilitado, porém em branco.

![](images/PedRemCarItensAbaixoEstoqueVazio.png)

Após definir o período e clicar no botão [ Calcular ], o grid será carregado, com todos os produtos que estão com a quantidade abaixo do valor definido para estoque máximo no cadastro de produto e somente os produtos que contiverem estoque máximo configurado.

|  |  |
| --- | --- |
| Qtde. Vendida | Será listada a quantidade vendida do produto, dentro do período informando. Esta coluna não terá incluência sobre os demais calculos. Caso não exista venda do produto dentro do período, o campo ficará zerado . |
| Qtde. Remessa | Será a diferença entre o estoque físico é máximo do produto, é possível fazer alteração da quantidade sugerida pelo sistema. |
| Est.Fisico | Listará a quantidade de estoque físico Caso esteja negativo, será apresentado o valor zerado |
| Estoque Máximo | Listará o estoque máximo do papel estoque do produto. Para melhorar a performance, listará apenas produtos com estoque máximo acima de zero. |

Mesmo produtos novos, sem movimentações de estoque, serão listados, desde que possui estoque máximo maior que zero.

Nestá ação, não possui o botão transportar, portanto, ao fechar o painel , todos os itens presentes nele, serão transportados. Caso exista necessidade de se excluir algum registro, basta selecionar ( CRTL+clikc do Mouse ) e acionar o botão [ Excluir Selecionados ]

Campos que ficam abaixo do grid, são meramente totalizadores, portanto estárão sempre desabilitados.

|  |  |
| --- | --- |
| Total Peso Bruto | somatório do peso bruto de todos os produtos listados no grid. |
| Total Peso Líquido | somatório do peso líquido de todos os produtos listados no grid. |
| Total Quantidade | somatório da coluna [ Qtde. Remessa ] de todos os produtos listados no grid. |
| Volume Total (m³) | somatório do volume de todos os produtos listados no grid, de acordo com valor definido no cadastro do mesmo |
