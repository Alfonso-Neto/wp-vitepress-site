# Atalhos para gerar pre venda e pedido de cotação simplificada

![](lib/NewItem2637.png)

## Introdução

Foi incluído teclas de atalho para geração de Pedido de Venda e Pré Venda no caso de uso Cotação de Venda Simplificada. Esta alteração visa agilizar o processo para geração de Pedido ou Pré Venda, executando a ação com apenas duas teclas.

Antes de utilizar os atalhos, deve-se efetuar a configuração dos tipos de documentos para cada tipo de ação. Estas configurações são efetuadas por parâmetros de filiais. Para efetuar a configuração, proceda da seguinte maneirá:

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações gerais > Parâmetros Filiais.

## Como Faz?

1. 2. Selecionar a opção Vendas > Documento Vendas.

- Alterar (![](images/liblibBotaoAlterar9.png)) ou Incluir (![](images/liblibBotaoIncluir20.png)) um parâmetro.

- Acessar a aba Cotação Venda Simplificada.

- Para habilitar a geração de Pedido de Venda, marque a opção Habilitar Geração Pedido Venda Direto e após selecione o Tipo de Documento desejado para ser utilizado no momento da geração do Pedido de Venda.

- Para habilitar a geração de Pré Venda, marque a opção Habilitar Geração Pré Venda Direto e após selecione o Tipo de Documento desejado para ser utilizado no momento da geração da Pré Venda.

Será apresentada a seguinte tela:

![](images/liblib47857_configFilial1.png)

Tela Parâmetros Filiais.

## Nota

Somente será exibida a tecla de atalho para as opções que estiverem habilitadas no parâmetro.

Após efetuada a configuração, é necessário fechar e abrir o sistema novamente.

Agora ao acessar o caso de uso Vendas > Cotações Vendas > Registrar Cotação Simplificada, será exibido no cabeçalho as teclas de atalho para cada opção habilitada.

Para fazer a geração do Pedido de Venda.

## Onde Faz?

1. 3. Acessar o menu Vendas > Cotações Vendas > Registrar Cotação Simplificada.

## Como Faz?

1. 4. Posicionar sobre a Cotação desejada.

Pressionar a tecla F10.

O sistema irá exibir uma mensagem questionando se deseja ou não gerar o Pedido de Venda da cotação. Caso desejar, clique em Ok.

![](images/liblib47857_GerarPedidoVenda1.png)

Tela Cotações Vendas Simplificadas.

Após executado este processo, o pedido já estárá disponível no caso de uso Vendas > Pedidos Vendas > Registrar Pedidos Vendas.

## Onde Faz?

1. 5. Acessar o menu Vendas > Cotações Vendas > Registrar Cotação Simplificada.

## Como Faz?

1. 6. Posicionar sobre a Cotação desejada.

Pressionar a tecla F11.

O sistema irá exibir uma mensagem questionando se deseja ou não gerar a Pré Venda da cotação. Caso desejar, clique em Ok.

![](images/liblib47857_GerarPreVenda1.png)

Tela Cotações Vendas Simplificadas.

Após executado este processo, o pedido já estárá disponível no caso de uso Automação Comercial > Pré Venda > Registrar Pré Venda.
