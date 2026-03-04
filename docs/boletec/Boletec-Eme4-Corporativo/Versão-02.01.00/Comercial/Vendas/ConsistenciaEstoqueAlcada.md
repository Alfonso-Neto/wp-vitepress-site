# Consistência Estoque Alçada

![](lib/NewItem2637.png)

## Introdução

Implementado alçada chamada Saldo Disponível Venda. Com ela configurada, o sistema bloqueará conforme o solicitado.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Cotações Vendas.

## Como faz?

1. 2. Para que o sistema avise ao usuário quando estiver cadastrando uma cotação de venda, no qual a quantidade informada seja menor que a disponível, foi implementado o campo Vendas de Itens Saldo Negativo. Nele o usuário informa que o sistema avise ao usuário

Será apresentada a tela:

![](images/NewItem704.png)

Tela Cotação Vendas.

## Onde faz?

1. 3. Acessar o menu Vendas > Manutenção Comercial > Políticas > Definir Alçadas.

## Como faz?

1. 4. Após isso, deve ser configurada a nova alçada chamada Saldo Disponível Venda. O valor de liberação deve ser alto, para que a alçada funcione corretamente.

Será apresentada a tela:

![](images/NewItem705.png)

Tela Definir Alçadas.

## Onde faz?

1. 5. Acessar o menu Vendas > Manutenção Comercial > Políticas > Políticas Comerciais.

## Como faz?

1. 6. Agora, deve ser configurada a política comercial do pedido de venda para que bloqueie o mesmo quando houver um caso em que seja acionada essa nova alçada.

Será apresentada a tela:

![](images/NewItem706.png)

Tela Políticas Comerciais.

## Onde faz?

1. 7. Acessar o menu Vendas > Cotações Vendas > Registrar Cotação Simplificada.

## Como faz?

1. 8. Após essas configurações, ao registrar uma nova cotação de venda, quando estiver registrando os itens e o saldo disponível é menor que a quantidade informada no item o sistema irá mostrar uma mensagem de Confirmação.

Será apresentada a tela:

![](images/NewItem707.png)

Tela Confirmação.

## Onde faz?

1. 9. Acessar o menu Elementos Fundamentais > Tipo de de Documentos > Vendas > Pedidos Vendas.

## Como faz?

1. 10. Para que funcione corretamente essa implementação, o parâmetro Retornar Saldo Disponível Pedido necessita estár marcado nos tipos de documentos da cotação e do pedido de venda.

É recomendável que o parâmetro Consistir Saldo Empresa esteja igual nos tipos de documentos de cotação de venda e pedido de venda. Porque caso estejam diferentes, na cotação pode aparecer a mensagem e depois ao gerar o pedido/pré-venda o sistema não irá bloquear o documento.

Será apresentada a tela:

![](images/NewItem708.png)

Tela Pedido Venda.
