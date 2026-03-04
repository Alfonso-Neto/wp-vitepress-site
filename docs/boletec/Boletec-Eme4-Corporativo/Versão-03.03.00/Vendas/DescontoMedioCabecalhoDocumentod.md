# Desconto Médio Cabeçalho Documento de Vendas

![](lib/NewItem2637.png)

Desconto Médio Cabeçalho Documento de Vendas

Implementado o cálculo do desconto médio na venda, campo será exibido no cabeçalho do documento. Com este cálculo parametrizado, o desconto sobre a comissão passa a ser feito baseado no desconto médio do documento e não pelo desconto por item.

Calculo desconto médio=(1-(Total Líquido dos Itens / Total Bruto dos Itens)) \*100

Configurações

Caminho de Tela: Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas

                            Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais

Geral >Geral > Habilitar % desc. Médio

![](images/TpDoctoHabDescMedio.png)

Utilização

Caminho da Tela:  Vendas >Pedidos Vendas>Registrar Pedido de Vendas

                             Vendas >Notas Fiscais >Registrar Notas Fiscais de Venda

No exemplo a seguir, a politica comercial está configurada para que, de acordo com o % desconto/Acréscimo no pedido/Nota, será aplicado desconto/Acréscimo do % de comissão do vendedor.

Neste exemplo, o representante possui 5% de comissão sobre a venda. A tabela de desconto de comissão indica, que se for aplicado o desconto de 5%  a 7%, será descontado 3,20 da comissão do vendedor.

Comissão: 5,00 - 3,20

![](images/TabelaDescontoComissao.png)

No pedido abaixo foi aplicado 5,56% de desconto no primeiro item, 7 % desconto no segundo item, totalizando desconto médio de 6,434960 %. Note que ao invés de 5% de comissão, representante receberá apenas 1,8% de comissão.

![](images/DescMedioPedidoVenda.png)
