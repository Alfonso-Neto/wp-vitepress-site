# Novo Papel Serviço Composição Produzido e Item Serviço Sob Encomenda

![](lib/NewItem2637.png)

## Introdução

Implementado caso de uso Manter Famílias Serviço Composição Produzido e Manter Serviço Composição Produzido para a manutenção deste novo papel do serviço.

Manter Produtos Produzidos foi criado uma nova guia para informar os serviços.

No documento de Ordem de Produção, será possível carregar as composições de serviços dos produtos produzidos automaticamente.

## Onde faz?

Acessar o menu Produção > Manutenção Produtos / Serviços / Composição > Manter Famílias Serviço Composição Produzido.

## Como faz?

Implementado caso de uso Manter Famílias Serviço Composição Produzido para a manutenção deste novo papel do serviço.

Será apresentada a tela:

![](images/libNewItem77.png)

Tela Manter Famílias Serviço Composição Produzido.

## Onde faz?

Acessar o menu Produção > Manutenção Produtos / Serviços / Composição > Manter Serviços Composição Produzido.

## Como faz?

Implementado caso de uso Manter Serviços Composição Produzido para a manutenção deste novo papel do serviço, com a implementação Código do Serviço.

Será apresentada a tela:

![](images/libNewItem78.png)

Tela Manter Serviços Composição Produzido.

## Onde faz?

Acessar o menu Produção > Manutenção Produtos / Serviços / Composição > Manter Produtos Produzidos.

## Como faz?

Implementada nova guia para informar os serviços. Nestá nova guia haverá somente três campos Serviço, Quantidade e Custo.

Será apresentada a tela:

![](images/libNewItem79.png)

Tela Manter Produtos Produzidos.

## Onde faz?

Acessar o menu Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção.

## Como faz?

Na Parte Item Produto foi criada uma nova parte chamada Item Serviço Sob Encomenda.

Com está parte ativa, será possível carregar as composições de serviços dos produtos produzidos automaticamente ou inseri-los manualmente ao ser informado o produto produzido, o sistema irá carregar os produtos composição e os serviços para está nova parte criada, e irá somar o valor destás composições no custo do item.

O parâmetro Permite Alterar Valor Unitário e Selecionar Somente Composição do Produto, tratam-se da permissão para alterar o valor unitário do item serviço composição e também em relação ao filtro de somente poder incluir serviços composição do produto produzido selecionado.

Será apresentada a tela:

![](images/libNewItem80.png)

Tela Ordem Produção Tipo de Documento.

## Nota

Para simular a implementação, ao incluir um Documento Ordem de Produção com o Tipo de Documento configurado e incluir o produto produzido, as composições serão carregadas automaticamente.

## Onde faz?

Acessar o menu Elementos Fundamentais > Tipo de Documentos > Produção > Ordem Produção.

## Como faz?

Para que o custo das composições sejam contemplado para compor o custo do produzido, deve-se configurar o parâmetro do tipo de documento chamado Origem Valor Unitário para Custo Composição.

Será apresentada a tela:

![](images/libNewItem81.png)

Tela Ordem Produção Tipo de Documento.
