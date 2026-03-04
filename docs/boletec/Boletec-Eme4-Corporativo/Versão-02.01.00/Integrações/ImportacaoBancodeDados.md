# Importação Banco de Dados

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite efetuar a importação dos cadastros e documentos do M3 a partir de dados inserido em banco de dados.

## Onde Faz?

1. 1. Acessar o menu Integração Externa > Integração Banco de Dados > Layout Importação Banco de Dados.

## Como Faz?

1. 2. O caso de uso Layout Importação Banco de Dados é utilizado para o cadastro de manutenção dos Layouts, Tabelas e Campos da importação. No campo principal deste caso de uso é possível executar as ações Importar Tabelas e Campos Layout e Refazer Tabelas e Campos Layout.

A ação Importar Tabelas e Campos Layout  efetua a importação de dados de um arquivo .txt que alimenta as Tabelas do M3 referentes as Tabelas e Campos Layout Importação banco de Dados.

A ação Refazer Tabelas e Campos Layout efetua as criações das tabelas físicas em Banco de Dados das tabelas importadas pela ação anterior.

Será apresentada a tela:

![](images/NewItem1018.png)

Tela Layout Importação Banco de Dados.

## Nota

Com está nova importação, é possível gerar um relatório com os campos requeridos para cada tabela de importação. A família do relatório criado é Layout Importação Banco de Dados e a partir destá família, foram implementado dois relatórios: Layouts Importação BD utilizado pelo cliente e Layouts Importação BD Developer utilizado pelo desenvolvimento da empresa ou consultores para documentação dos dados a serem importados.

## Onde Faz?

1. 3. Acessar o menu Integração Externa > Integração Banco de Dados > Importação Banco de Dados.

## Como Faz?

1. 4. Este caso é utilizado para executar uma importação e salvá-la. Na edição deste caso de uso devem ser informado a Filial e o Layout a ser importado.

Caso de existir o campo Filial nas tabelas importadas, serão efetuados filtros somente pela filial da importação.

Ao confirmar a Importação o processo será efetuado. No final serão gravadas ocorrências de sucesso ou erro das importações efetuadas em um grid mostrado baixo do campo das Importações.

Será apresentada a tela:

![](images/NewItem1019.png)

Tela Importação Banco de Dados.

## Nota

Este processo de importação também pode ser realizado pelo caso de uso Central de Informações > Agendar Tarefas.

## Onde Faz?

1. 5. Acessar o menu Integração Externa > Integração Banco de Dados > Tipos Operações Banco de Dados.

## Como Faz?

1. 6. Este caso de uso é utilizado para cadastrar os Tipos de Documentos para a importação de documentos. Cada importação de Documento será tratado como dado da tabela TIMU\_Documento um campo Código Tipo de Operação. Através deste código será utilizado o Tipo Operação escolhido para saber qual tipo de documento e Situação de Digitação que o documento assumirá.

Será apresentada a tela:

![](images/NewItem1020.png)

Tela Tipos Operações Banco de Dados.
