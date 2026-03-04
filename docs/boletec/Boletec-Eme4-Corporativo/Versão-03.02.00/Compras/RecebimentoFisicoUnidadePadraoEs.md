# Recebimento Físico Unidade Padrão Estoque

![](lib/NewItem2637.png)

Recebimento Físico Unidade Padrão Estoque

Será possível registrar recebimento físico utilizando a unidade padrão de estoque.

![](images/11nota.jpg) Recurso somente funcionando quando o recebimento físico é gerado pela integração de estoque

Configuração Tipo de Documento

Caminho da Tela: Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais

Marcar o novo parâmetro [ Recto. Físico na Unidade de Estocagem ], porém o mesmo estárá disponível apenas se o o campo [ Tipo Documento Receb. Físico ] estiver preenchido, pois irá funcionar apenas quando o Documento de recebimento físico for gerado automático.

![](images/TpDoctoNFCompraIntegraEstoqueRecbFisico.png)

Configuração no Cadastro de Produto

Caminho da Tela: Elementos Fundamentais > Produtos > família Produto Ativo

Necessário que produto possua duas unidades de medida cadastradas e possui unidade de conversões

![](images/ProdutoUnidadeConversao.png)

Utilização

Registrar Nota Fiscal de Compra

Caminho da Tela: Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

No exemplo abaixo, o documento foi registrado com unidade de medida [ saco ] onde cada produtos possui sua unidade de conversão  para [ Kg ]

![](images/CompraCompraUnidadePadrao.png)

Registro do Documento Recebimento Físico

Caminho da Tela: Compras > Recebimento Físico > Registrar Recebimentos Físicos

Documento será gerado como digitação [ Rascunho ] após gravação da nota fiscal de compra. O campo unidade será alimentado pela unidade padrão de estoque e Quantidade Original será alimentada com quantidade convertida para unidade padrão de estoque

![](images/RecebimentoFisicoUnidadePadrao.png)
