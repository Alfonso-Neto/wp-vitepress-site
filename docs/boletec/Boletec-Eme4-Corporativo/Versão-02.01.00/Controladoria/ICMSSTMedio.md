# ICMS ST Médio

![](lib/NewItem2637.png)

## Introdução

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Impostos > Manutenção Tributação Produtos > Tributação Produtos.

## Como faz?

1. 2. Tributação Produto, adicionado ao campo origem Valor Base ICMS ST Saída dentro da tributação do produto na aba ICMS Retido das Saída junto as duas opções já existentes 1° Última Compra 2° Valor de Venda 3° ICMS ST Médio. A partir deste parâmetro ao carregar ICMS Retido nos documentos de saída, o valor ICMS ST Médio é atribuído ao ICMS Retido Valor Base.

Será apresentada a tela:

![](images/NewItem387.png)

Tabela Tributações Produtos.

## Onde faz?

1. 3. Acessar o menu Vendas > Notas Fiscais Venda > Registrar Notas Fiscais.

## Como faz?

1. 4. A partir deste parâmetro ao carregar ICMS Retido nos documentos de saída, o valor ICMS ST Médio é atribuído ao ICMS Retido Valor Base. ICMS Retido atribuído a doctos de saída.

Será apresentada a tela:

![](images/NewItem388.png)

Tabela Nota Venda.

## Onde faz?

1. 5. Acessar o menu Compras > Notais Fiscais > Consultar Produtos Movto. ICMS ST Médio.

## Como faz?

1. 6. Foi criado caso de uso para consulta e recálculo da movto. ICMS ST por produto. Caso de Uso de Consulta e Recálculo ao selecionar um produto e clicar em Ações > Recalcular Movto. ICMS ST, será efetuado o recálculo do produto para todas as filiais, a partir da última saída encontrada. Caso houver algum Ajuste de Preço posterior a está saída, o recálculo é finalizado.

Será apresentada a tela:

![](images/NewItem103.png)

Tabela Consultar Produtos Movto. ICMS ST Médio.

## Nota

Toda a reintegração de documentos, somente pode ser efetuada caso não contenham saídas posteriores a movimentação ICMS registrada.

Na inserção de documentos com data retroativa, somente poderá ser inserido caso não contenham saídas posteriores, e caso a inserção aconteça, os valores para o cálculo dos campos é assumido não o último registro mas sim o último registro anterior a data do documento.

## Onde faz?

1. 7. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Estoque > Ajustes Preço Custos.

## Como faz?

1. 8. Integração Tipo Documento foi criado módulo para integração das movimentações. No tipo de documento ao ser marcado a integração Movto. ICMS ST a qualquer manipulação do documento que haja integração, os valores são atualizados ou inseridos.

Será apresentada a tela:

![](images/NewItem104.png)

Tabela Ajuste Preço Custo.

## Onde faz?

1. 9. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Estoque > Ajustes Preço Custo.

## Como faz?

1. 10. Utiliza ICMSST Médio Tipo Documento Ajuste Preço, para que um documento de Ajuste de Preço efetue os ajustes na tabela de movto. ICMS ST, o parâmetro Utiliza ICMS ST deve estár ativo.

O ajuste de preço pode ajustar valores ST Médio assumidos nas próximas movimentações e quantidades de saldo. Se a quantidade de saldo não for informada, é assumido a última quantidade calculada na tabela de Movto. ICMS ST.

Será apresentada a tela:

![](images/NewItem105.png)

Tabela Ajuste Preço Custo.

## Onde faz?

1. 11. Acessar o menu Estoque > Registrar Ajuste Preço Custo.

## Como faz?

1. 12. Ao marcar Utiliza ICMS ST Médio em Ajuste de Preço ao marcar o parâmetro citado os campos são habilitados no item produto estoque do Ajuste de Preço.

Será apresentada a tela:

![](images/NewItem389.png)

Tabela Ajuste Preço Custo.
