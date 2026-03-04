# Alçada Margem Mínima por Item

![](lib/NewItem2637.png)

## Introdução

Implementado bloqueio de documentos Pedido/Cotação de Vendas quando a margem de lucro do item for inferior a Margem Mínima configurada.

O controle de bloqueio margem de lucro será feito a partir dos cálculos da tela de Simulação de Preço de Venda. Ao efetuar uma Simulação de Preço de Venda serão calculados os valores de Margem de Lucro.

## Onde faz?

1. 1. Acessar o menu Compras > Ordens de Compras > Registrar Alçadas.

## Como faz?

1. 2. Devemos ligar o parâmetro Calcular Margem de Lucro nos parâmetros de item produto do Tipo de Documento.

Será apresentada a tela:

![](images/NewItem583.png)

Tela Cotação Vendas.

## Onde faz?

1. 3. Acessar o menu Vendas > Manutenção Comercial > Políticas > Definir Alçadas.

## Como faz?

1. 4. Em seguida devemos configurar a alçada Margem Lucro Mínima Item para o bloqueio do documento.

Será apresentada a tela:

![](images/NewItem584.png)

Tela Definir Alçadas.

## Onde faz?

1. 5. Acessar o menu Vendas > Manutenção Comercial > Políticas > Políticas Comerciais.

## Como faz?

1. 6. Após a alçada configurada, devemos cadastrar uma política para está alçada.

Será apresentada a tela:

![](images/NewItem585.png)

Tela Políticas Comerciais.

## Onde faz?

1. 7. Acessar o menu Vendas > Pedidos Vendas > Registra Pedido Vendas Simplificado.

## Como faz?

1. 8. Ao registrar um documento de Pedido de Venda ou Cotações Vendas, deve-se simular o preço de venda para o produto, basta apertar no caso ![](images/NewItem1158.png).

Será apresentada a tela:

![](images/NewItem1916.png)

Tela Assistente para Formar Preço de Venda.

## Nota

Pode-se visualizar a tela acima que a Margem está em vermelho, pois está abaixo da Margem Mínima.

Este Preço de Venda ao ser carregado mostrará uma consistência de que foi atingida a Margem Mínima, e posteriormente ao confirmar o documento bloqueará o item pela alçada de bloqueio.

## Nota

Ao confirmar o documento, o mesmo sofrerá o bloqueio dos itens com margem mínima atingida.

## Onde faz?

1. 9. Acessar o menu Vendas > Pedidos Vendas > Liberar Pedidos Bloqueados.

## Como faz?

1. 10. Ao registrar um documento de Pedido de Venda ou Cotações Vendas, deve-se simular o preço de venda para o produto.

Será apresentada a tela:

![](images/NewItem1919.png)

Tela Documentos Pedidos Vendas.
