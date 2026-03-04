# Inventário via Coletor

![](lib/NewItem2637.png)

## Introdução

Poder realizar inventários através de coletor de dados.

No inventariar foi adicionado uma ação Habilitar Entrada Via Coletor. Ao habilitar a entrada, o usuário tem a opção de fazer a contagem passando o código de barras a cada produto (neste caso cada vez que for registrado uma vez o código, será somado a quantidade 1 ao total do produto no inventario) ou informar a quantidade e após informar o código de barras.

## Onde Faz?

1. 1. Acessar o menu Estoque > Inventário > Inventariar.

## Como Faz?

1. 2. Incluir.

- Preencher os campos Descrição Inventário, Tipo Inventario, Tipo de Documento de Entrada e Tipo de Documento de Saída.

- Confirmar inclusão.

- Clicar em Ações > Habilitar Entrada Via Coletor.

- Campo Solicita Quantidade.

- Marcado: o sistema irá solicitar que seja informada a quantidade do produto. Após confirmada a quantidade, será solicitado o código de barras do produto.

- Desmarcado: o sistema irá solicitar somente o código de barras do produto, assim, a cada vez que for informado, o sistema irá somar 1 a quantidade do produto informado.

- Após definido a opção acima, deve-se conectar o coletor de dados ao servidor.

Será apresentada a tela:

![](images/NewItem2235.png)

Tela Inventariar.
