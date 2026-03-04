# Inventariar com coletor de dados

![](lib/NewItem2637.png)

## Introdução

Foi implementado na rotina de Inventariar para que o mesmo seja executado via coletor de dados, para assim agilizar o processo de inventário.

Nestá nova forma, o usuário irá apenas incluir o inventário no M3 e habilitar a entrada de dados via coletor. A partir dai, o processo para contagem irá dar-se através do coletor de dados.

## Nota

A leitura do código do produto é referente ao código da barras do produto. Esta informação fica localizada no seguinte caminho:

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Produto > Família Produtos.

## Como Faz?

1. 2. Alterar a família produto desejada.

- Acessar a aba Produtos.

- Alterar o produto desejado.

- Acessar a aba Outros Dados.

- Campo Código de Barras.

Para efetuar o inventário através do coletor de dados não é necessário efetuar configurações. Para utilizar o coletor, deve-se apenas habilitar o uso do mesmo no caso de uso de inventariar. Segue abaixo instruções:

## Onde Faz?

1. 3. Acessar o menu Estoque > Inventário > Inventariar.

## Como Faz?

1. 2. Clicar em Incluir (![](images/liblibBotaoIncluir29.png)).

- Preencher os dados do inventário (Filial, Data, Referência, Descrição, Tipos de Documento, etc).

- Confirmar Inclusão de inventário.

- Posicionar sobre o inventário criado.

- No meio da tela, descrita como Produtos Inventariados, clicar em Ações > Habilitar Entrada Via Coletor.

Será apresentada a tela:

![](images/liblib34311_TelaIventariar1.png)

Tela Inventariar.

Verifique que neste, o sistema irá apresentar o Status de conexão com o coletor de dados.

O campo Solicitar Quantidade permite fazer o inventário de duas formas:

- Marcado: O sistema irá solicitar no coletor a quantidade para que o usuário digite, para após ser inserido o código de barras.

- Desmarcado: O usuário terá de passar em cada produto o código de barras, inserindo assim a quantidade 1 para cada leitura de código de barras.

## Nota

Caso seja utilizado a opção Solicitar Quantidade, é recomendado marcar este parâmetro antes de conectar o coletor de dados ao computador.

## Nota

Com a opção Solicitar Quantidade marcada, o usuário terá sempre de informar a quantidade do produto, para após passar o código de barras do mesmo. Quando digitada a quantidade, é necessário pressionar o Enter do coletor de dados.
