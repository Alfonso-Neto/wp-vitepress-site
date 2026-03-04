# Importar lista de preço de vários fornecedores em único arquivo

![](lib/NewItem2637.png)

## Introdução

Efetuada melhoria na rotina de importação de lista de preço de fornecedores. Antes o sistema só permitia importar no arquivo somente os preços de um fornecedor. Com está nova alteração, o arquivo pode possuir diversos fornecedores e produtos para si.

O layout continua o mesmo - será relembrado abaixo - sendo necessário apenas incluir um novo segmento H ao iniciar os preços de um novo fornecedor.

Para fazer está importação, não é necessário fazer qualquer configuração adicional, a não ser marcar uma opção no momento da importação.

Para fazer a importação da lista de preço de vários fornecedores em um único arquivo.

## Onde Faz?

1. 1. Acessar o menu Compras > Manutenção Produtos / Serviços > Importar Lista de Preços de Fornecedores.

## Como Faz?

1. 2. Clicar em Incluir (![](images/liblibBotaoIncluir30.png)).

- Marcar a opção Importar Lista Preço Múltiplos Fornecedores. Ao marcar este parâmetro, o sistema irá ocultar o campo Fornecedor.

- Preencha o campo Assunto.

- Em Nome do Arquivo, selecione o arquivo desejado.

- Informe a Descrição, se necessário.

- No campo Tipo Código Produto, selecione o tipo utilizado no arquivo.

- No campo Delimitador, selecione a opção Ponto e Vírgula.

- Por fim clique em confirmar.

Caso apresente divergências ou não encontrar algum item, o sistema irá apresentar o log na aba Ocorrências de Divergência.

Layout

Segue abaixo a especificação do layout a ser utilizado para importação.

|  |  |  |  |
| --- | --- | --- | --- |
| Seguimento H = Header | | | |
| Campo | Descrição | Conteúdo | Tipo |
| 1 | Identificador 'H'. | H | A |
| 2 | CNPJ do Fornecedor com 14 Posições. |  | N |
| 3 | Nome Fornecedor. |  | A |
| 4 | Data Início Vigência - Formato 'ddmmaaaa'. |  | N |

|  |  |  |  |
| --- | --- | --- | --- |
| Segmento D = Detalhes | | | |
| Campo | Descrição | Conteúdo | Tipo |
| 1 | Identificador 'D'. | D | A |
| 2 | Código Produto. |  | A |
| 3 | Descrição Produto. |  | A |
| 4 | Valor Unitário com 3 casas decimais.  Exemplo: 112,55.  No arquivo: 112550. |  | N |
| 5 | Cód. Unidade Medida. |  | A |
| 6 | Cód. Tabela de Preço Fornecedor. |  | A |
| 7 | Cód. Índice Financeiro (Moeda). |  | A |

## Nota

Para o Layout acima deve ser utilizado para delimitador entre os campo o Ponto e virgula (;).
