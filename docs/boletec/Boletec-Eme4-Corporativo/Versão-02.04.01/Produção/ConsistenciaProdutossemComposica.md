# Consistência Produtos sem Composição em  Ordem de Produção/ Entrada Produção

![](lib/NewItem2637.png)

Consistir Produtos sem Composição na Ordem de Produção / Entrada de Produção

Implementado Parâmetro para definir se será consistido inclusão de produtos sem composições na Ordem de Produção e na Entrada de produção

Configurações

Ordem de Produção

Caminho da Tela: Elementos Fundamentais > Tipos de Documentos > Ordem de Produção

Partes Documento >> Aba Item Documento >> Aba Geral marcar o campo [ Não Permitir item sem composição ]

![](images/TipoDoctoOrdProdConsisSemComposicao.png)

Entrada de Produção

Caminho da Tela: Elementos Fundamentais > Tipos de Documento > Entrada de Produção

Partes Documento >> Aba Item Produção c/ Composição >> Aba Geral marcar o campo [ Não permitir item sem composição ]

![](images/TipoDoctoEntProdParSemComposicao.png)

Utilização

Gerando Ordem de Compra a Partir do Pedido de Venda

Caminho da Tela: Vendas > Pedidos de Venda > Gerar Ordem de Produção

Sistema irá bloquear a geração da Ordem de compra enquanto houver itens sem composição.

![](images/MensProdSemComposicao.png)

Gerando Ordem de Produção por Item a Partir do Pedido de Venda

Caminho da Tela:  Vendas > Pedidos de Venda > Gerar Itens Ordem de produção

Ao gerar Ordem de Produção a partir de item de pedido de venda, e o item escolhido não possuir composição, não será gerado a Ordem de Produção e sistema irá apresentar a mensagem abaixo:

![](images/MensProdSemComposicao.png)

Ordem de Produção

Caminho da Tela: Produção > Ordem de Produção > Registrar Ordem de Produção

No momento que for informado um produto que não possui composição cadastrado o sistema não incluirá o item e emitirá mensagem conforme imagem abaixo:

![](images/OrdProdConsisComposicao.png)

Entrada Ordem de Produção

Caminho da Tela: Produção > Entrada de Produção

Nestá tela a consistência será feita no momento que for informada a quantidade.

![](images/EntProdConsisSemComposicao.png)
