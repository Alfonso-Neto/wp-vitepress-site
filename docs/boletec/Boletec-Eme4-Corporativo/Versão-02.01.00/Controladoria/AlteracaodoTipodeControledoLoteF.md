# Alteração do Tipo de Controle do Lote FCI

![](lib/NewItem2637.png)

## Introdução

Foi ajustado para ser possível fazer a alteração do Tipo Controle Movimentação dos produtos pelo caso de uso Inventariar. Esta alteração do tipo de lote se faz necessário para os produtos que possuem estoque positivo no sistema e seu tipo de controle não é feito pelo FCI.

## Onde faz?

1. 1. Acessar o menu Estoque > Inventário > Inventariar.

## Como faz?

1. 2. Ao incluir um novo Inventário, o usuário deve selecionar a opção Inventário FCI no campo Tipo Inventário. Ao fazer isso o sistema habilitará o campo Controle Mov. FCI na grid de Produtos Inventariados. Esse campo possui os valores PEPS por Almoxarifado e PEPS por Filial.

Será apresentada a tela:

![](images/NewItem155.png)

Tela Inventariar.

Ao confirmar um produto a ser inventariado, o sistema libera na parte inferior esquerda da tela um grid correspondente com a opção escolhida no campo Controle Mov. FCI. Caso seja PEPS por Almoxarifado o sistema libera o grid Item Inventário Lote FCI, caso seja PEPS por Filial o sistema libera o grid Item Inventário Mov. PEPS FCI. O sistema também posiciona o grid Item Inventário na parte inferior direita da tela e não permite mais a edição dos registros, pois, esses registros irão formar a saída de estoque que tem de ser sempre a mesma quantidade do saldo em estoque do produto.

Será apresentada a tela:

![](images/NewItem156.png)

Tela Inventários.

## Como faz?

1. 3. Os grids Item Inventário Lote FCI e Item Inventário Mov. PEPS FCI possuem os mesmos campos: Almoxarifado Papel Produto, Saldo Inventário, % Importado, Número do FCI, Valor Unitário e Unidade Papel Produto. Desses campos apenas o campo % Importado não é obrigatório. O campo Número do FCI deve conter 36 dígitos incluindo os hifens. Os campos Saldo Inventário e Valor Unitário deverão ter o valor maior que zero. Ao incluir um novo registro nesse grid, o sistema busca o valor do Preço de Custo do produto para informar automaticamente no campo Valor Unitário.

Será apresentada a tela:

![](images/NewItem157.png)

Tela Item Inventário Lote FCI.

## Onde faz?

1. 4. Acessar o menu Estoque > Inventário > Encerrar Inventário.

## Como faz?

1. 5. Esses dois grids Item Inventário Lote FCI e Item Inventário Mov. PEPS FCI, servem para formar os itens do documento de entrada no estoque, ou seja, o valor do campo Saldo Inventário desses registros somados tem que ser igual ao valor do Saldo Estoque do produto.

Ao encerrar o inventário no caso de uso, o sistema gerará dois documentos, um de saída direta do estoque e outro de entrada direta do estoque. O documento de saída do estoque terá como seus itens, os registros do grid Item Inventário. Esse documento irá zerar o saldo em estoque do produto. Após gerar o documento de saída, o sistema automaticamente alterará o campo Tipo Controle Movimentação para o valor informado no campo Controle Mov. FCI, e o campo Utiliza Lote será desmarcado. Esses campos ficam no cadastro do produto.

Será apresentada a tela:

![](images/NewItem158.png)

Tela Encerrar Inventário.
