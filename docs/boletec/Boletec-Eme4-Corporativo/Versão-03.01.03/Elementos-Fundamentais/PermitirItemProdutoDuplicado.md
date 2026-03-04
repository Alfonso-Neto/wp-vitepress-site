# Permitir Item Produto Duplicado

![](lib/NewItem2637.png)

Permitir Item Produto Duplicado

Implementado os parâmetros [ Permitir Duplicados ], [ Não Permite Duplicados (Consiste) ]  e [ Não Permite Duplicados (Aviso) ]

|  |  |
| --- | --- |
| Permitir Duplicados | Não será apresentado mensagem e nem bloqueio ao ser informado o item produto duplicado nos documentos |
| Não Permite Duplicados (Consiste) | Não irá permitir informar produto duplicado.  Caso o produto seja inserido pela digitação rápida e no tipo de documento em uso o parâmetro [ Item produto > Geral > Agrupar Itens Iguais e Somar Quantidade ] estiver marcado, não será feito o bloqueio, por que entende-se que usuário irá passar X vezes o produto utilizando leitor de código de barras |
| Não Permite Duplicados (Aviso) | Será apresentado mensagem de duplicidade de produto, solicitando ao usuário se deseja mesmo incluir  o item duplicado.  Caso o produto seja inserido pela digitação rápida não será feito a consistência. |

![](images/11nota.jpg)Não será feito nenhuma consistência ao transportar produtos de outros documentos, neste casos é necessário deixar os tipos de documento com a mesma configuração.

Implementado nos tipos de documento: Cotação Vendas, Pedido Vendas, Nota Vendas, Pedido Remessa, Contrato Compras, Ordem Compra, Nota Compra e Item Estoque

![](images/PermitirItemDuplicado.png)
