# Geração Bloco K

![](lib/NewItem2637.png)

## Introdução

Geração dos Registros 0150/0200/0210/K200/K230/K235.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção

## Como Faz?

1. 2. Será gerado os registros 0200,K200 para produtos:

1. 3. Saldo > 0,

1. 4. Status do Papel Produto Ativo,

Tipo Item Sped Família Produto:

![](images/NewItem60.png)

Tabela Família Produtos Ativos.

## Nota

Registro 0210, Levará as composições que apontam para o registro 0210 quando estiverem com o Status de Ativa.

![](images/NewItem61.png)

Tela Manter Produto Produzido.

## Nota

Registro 0150 irá levar as identificações informadas no almoxarifado para o registro K200, para informar quais saldos de produtos estão em posse de outros.

## Nota

K230 irá selecionar as ordens de produção com situação Atend. Parcial, Fechado, com padrão de documento Documento Entrada Produção, Documento Ordem Produção

Detalhando no K235 a composição do produto produzido.

![](images/NewItem62.png)

Tela Ordem de Produção.

## Nota

K230 também terá origem no documento entrada de produção que o parâmetro no tipo de documento Não Gera Bloco K estiver desmarcado, considerando os parâmetros na família produto Produto em Processo, Produto Acabado

![](images/NewItem466.png)

Tela Ordem de Produção.

## Nota

K230 também terá origem no documento saída de produção que o parâmetro no tipo de documento Não Gera Bloco K estiver desmarcado, considerando os parâmetros na família produto Produto em Processo, Produto Acabado

## Nota

Considerando os produtos que tiveram entrada de matéria prima e saída de produto produzido no registro K235.
