# Integração WMS - Pedido de Venda Entrega Futura

![](lib/NewItem2637.png)

Integração WMS - Pedido de Venda Entrega Futura

Objetivo

Ao realizar uma venda onde parte do pedido será entregue no ato da venda e o restánte será entregue no futuro.

Configurações

Caminho da Tela: Elementos Fundamentais > Estrutura Interna > Planos de Classificações > Categorias

Marcar o campo [ Entrega Futura ]

![](images/CadCategoriaEntregaFutura.png)

Utilização

Ao realizar uma venda utilizando o tipo de venda onde o parâmetro [ Entrega Futura ]  estiver marcado, será necessário fazer a liberação dos itens a serem enviado para o wms.

Caminho da Tela: Vendas > Pedidos Venda > Liberar Pedido Wms

Quando é registrado um pedido de venda de entrega Futura o campo quantidade Wms ficará zerado, sendo necessário liberação manual do usuário.

![](images/11nota.jpg)O campo quantidade wms será preenchido com valor da quantidade quando o pedido de venda não for uma entrega Futura.

Nestá tela serão listados apenas os pedidos onde o tipo de venda for Entrega futura, para liberar é necessário incluir uma ocorrência de liberação, conforme imagem abaixo

![](images/LiberaPedidoVendaWms1.png)

Ao incluir uma ocorrência o sistema já faz o calculo da quantidade restánte do item

![](images/LiberaPedidovendaWms2.png)

Não é permitido informar quantidade maior que do item do pedido. Consistência é considerado o  saldo a liberar e quantidade WMS.

![](images/11nota.jpg) Quando houver retorno do wms da separação do pedido, e for faturado, a quantidade wms será zerada. Por que nos casos de faturamento parcial é necessário enviar apenas a nova quantidade ao wms.

![](images/11nota.jpg)Não será permitido excluir ou alterar as ocorrências após a gravação, pois o MultM3 não possui controle do pedido já está em processo de separação. Caso usuário libere a quantidade maior, é necessário cancelamento do item ou do pedido , e refazer o mesmo.

![](images/NewItem1124.png)
