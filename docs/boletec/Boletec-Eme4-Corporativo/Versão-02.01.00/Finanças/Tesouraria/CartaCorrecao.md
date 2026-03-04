# Carta Correção

![](lib/NewItem2637.png)

## Introdução

Realizada implementação para fazer cartas de correção de notas fiscais eletrônicas pelo sistema M3.

## Onde Faz?

1. 1. Acessar o menu Extração de Informações > Nota Fiscal Eletrônica > Carta Correção.

## Como Faz?

1. 2. Neste caso de uso serão listados todos os documentos já autorizados eletronicamente.

Será apresentada a tela:

![](images/NewItem2251.png)

Tela Documento Carta Correção.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Configurações Gerias > Parâmetros Filiais > Nota Fiscal Eletrônica > Documento NFe.

## Como Faz?

1. 4. Neste caso de uso foi implementado o campo Quantidade Dias Carta Correção, para informar a quantidade máxima de dias que os documentos irão aparecer neste caso de uso a partir de sua emissão. Caso não encontre tal configuração, ou caso o usuário esteja logado em mais de uma filial por default o sistema irá mostrar os documentos dos últimos 25 dias.

Será apresentada a tela:

![](images/NewItem2252.png)

Tela Parâmetros Filiais.

## Onde Faz?

1. 5. Acessar o menu Extração de Informações > Nota Fiscal Eletrônica > Carta Correção.

## Como Faz?

1. 6. Neste caso de uso tem as opções Incluir Nova Correção, Consultar Correção e Gerar XML Carta.

|  |  |
| --- | --- |
| Incluir Nova Correção | O sistema irá abrir a tela como espelho do documento, mostrando os campos possíveis a serem corrigidos. Ao lado de cada campo existe o campo Corrigir que deverá ser marcado para que o sistema habilite a correção. |

Será apresentada a tela:

![](images/NewItem2253.png)

Tela Documento Carta Correção.

## Como Faz?

1. 7. Na guia Correção deve ser informado a correção que foi realizado. Este campo será atribuído ao XML que irá para a SEFAZ.

Será apresentada a tela:

![](images/NewItem2254.png)

Tela Documento Carta Correção.

## Nota

Após ser confirmado a carta de correção, o sistema irá gravar uma ocorrência de correção para este documento. Segundo a SEFAZ, só é permitido gravar 20 correções por documento. Nestá ocorrência de correção, o usuário deverá mandar gerar o arquivo XML. Este arquivo será gerado no mesmo local do XML da NFe.

Após ser feito o processamento do arquivo XML pela SEFAZ, eles retornarão esse processamento com outro arquivo XML, indicando o sucesso ou não. Caso haja sucesso, nestá ocorrência será gravado a Data Processamento, Hora Processamento e Num. Protocolo. Esse retorno é feito de forma automática pelo sistema, ou seja, não há ação do usuário.
