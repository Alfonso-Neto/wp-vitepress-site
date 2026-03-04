# Integração de Saída WMS

![](lib/NewItem2637.png)

## Introdução

Implementada integração das saídas do M3 com o WMS FullSoft para separação dos pedidos.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa.

## Como Faz?

1. 2. Neste caso de uso se deve configurar os campos conforme abaixo.

Será apresentada a tela:

![](images/NewItem891.png)

Tela Parâmetros Empresa.

## Nota

Não Controla: Assim que gravar o pedido como confirmado, vai criar uma ocorrência de liberação para o WMS e alterar o campo Situação WMS do pedido para 0 - Enviado para o WMS.

Controla: Assim que gravar a carga no pedido, vai criar uma ocorrência de liberação para o WMS e alterar o campo Situação WMS do pedido para 0 - Enviado para o WMS.

Com este opção de controla, o usuário também tem a possibilidade de liberar o pedido, mesmo sem ter vinculado uma carga para o pedido. O pedido que já possuir uma carga vinculada e já estiver registrado no WMS Tabela TB\_WMS\_PEDIDOS não poderá ter sua carga alterada ou excluída.

Com Liberação: O usuário seleciona os documentos que deseja gerar a ocorrência de liberação para o WMS.

Este caso filtra os pedidos de venda e pedidos de remessa conforme a data definida na tela e que estiverem com o campo Situação WMS do pedido igual a ‘

NULL.

Depois que é gerada a ocorrência para o documento, este documento fica disponível na View V\_WMS\_PEDIDO. Com isso, o WMS processa o documento e gera registros na tabela TB\_WMS\_PEDIDOS, e posteriormente vai atualizando o seu status.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas.

## Como Faz?

1. 4. As entradas dos tipos de documentos de pedidos que serão controlados pelo WMS deverão estár com o parâmetro Integra WMS marcado.

Será apresentada a tela:

![](images/NewItem893.png)

Tela Pedido Venda.

## Onde Faz?

1. 5. Acessar o menu Central de Informações > Agendar Tarefas.

## Como Faz?

1. 6. Para ler o retorno dos pedidos separados pelo WMS na tabela TB\_WMS\_PEDIDOS, configurar um método agendado para que seja executado em determinado intervalo de tempo.

Será apresentada a tela:

![](images/NewItem894.png)

Tela Tarefas Agendadas.
