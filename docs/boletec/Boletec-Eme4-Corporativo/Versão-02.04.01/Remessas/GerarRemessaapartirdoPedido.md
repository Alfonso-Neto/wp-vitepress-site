# Gerar Remessa a partir do Pedido

![](lib/NewItem2637.png)

Gerar remessas a partir do pedido de venda

Tem por objetivo geração de notas de remessa a partir do itens de pedidos de venda.

Caminho da Tela: Remessas > Carregar Itens Pedido de Venda para Remessas

![](images/CarItemPedVendaRemessa.png)

Funcionalidades da Tela:

oSomente irá transportar Item Produto;

oSerá gerado do pedido total, sem possibilidade de selecionar ou alteração de quantidades;

oNão controla saldo de Pedido, ou seja, é possível gerar mais de uma remessa a partir do mesmo pedido;

oAo gerar a remessa o campo [ Nº Remessa ] será alimentado sempre pela ultima remessa gerada;

oNão será gerada ocorrência no Documento de Pedido de Venda;

oDocumento de Remessa gerado a partir do Pedido de Venda não poderá ser excluído, apenas cancelado;

oSeguindo padrão do M3, somente poderá gerar remessa a partir de pedidos confirmados, pedidos Bloqueados é necessário liberação;

oSerá gerado uma nota para cada Pedido de venda;

oValor unitário irá respeitar o configurado do tipo de documento de destino, para respeitar o valor unitário do pedido no tipo de documento de destino, o campo origem valor unitário deverá estár como [ Informado ]

Filtros

|  |  |
| --- | --- |
| Emissão | Período de emissão do Pedido de Venda |
| Cliente | Selecionar o Cliente a filtrar |
| Situação | Sem Remessa: Ainda não foi gerado nenhum remessa  Com Remessa: Já foi gerado remessa  Todos: Todos os pedidos em Aberto |

![](images/CarItemPedVendaRemessaFiltros.png)

Dados Geração Nota Remessa

|  |  |
| --- | --- |
| Data Emissão | Deverá ser informado a data de emissão da nota, por padrão traz a data atual |
| Data Entrada/Saída | Deverá ser informado a data de Entrada/ Saída, por padrão traz a data atual |
| Tipo de Remessa | Poderá ser gerado Remessas Enviadas Saídas ou Remessa Recebidas Entrada, de acordo com está seleção, será aplicado a Busca do tipo de documento |
| Tipo de Documento | Selecionar o tipo de documento, será filtrado o padrão do tipo de Documento de acordo com o campo selecionado no [ Tipo de Remessa ], importante utilizar tipo de documento com campo [ série ] configurado. |
| Agrupar Itens Iguais | Serão agrupados os produtos que possuírem o mesmo código, preço, unidade, almoxarifado e no mesmo pedido, somando as quantidades |
| Gerar Como Digitado | Esse parâmetro irá gerar a nota de remessa como digitada, o que permite intervenção antes da confirmação definitiva do documento. Também permite uma conferencia |

![](images/CarItemPedVendaRemessaDadosGeracao.png)
