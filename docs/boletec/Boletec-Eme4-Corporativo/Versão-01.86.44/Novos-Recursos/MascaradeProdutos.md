# Máscara de Produtos

![](lib/NewItem2637.png)

## Introdução

Criado tratamento no M3 para que ao cadastrar um produto, possa ser utilizada informações como código do grupo e marca do produto para compor o código do item. Alem destes, pose ser utilizados outros caracteres, como ponto (.) e hífen (-).

Os caracteres que podem ser utilizado são os seguintes:

|  |  |
| --- | --- |
| Caracteres | Descrição |
| G | Referente ao Código do Grupo. |
| M | Referente ao código da Marca. |
| X | Referente ao sequencial do produto. |

## Como Faz?

1. 1. Suponhamos que o iremos cadastrar um produto que pertença ao Grupo de produto "12" e a Marca de código "44", com a máscara cadastrada como "GGG.MM-XXXX", teremos o seguinte resultado: 012.44-0001. Ao incluir um novo produto para o mesmo grupo e marca, teremos o seguinte código: 012.44-0002.

Ao incluir um novo produto utilizando o mesmo grupo, porem o código da Marca igual a "32", teremos o seguinte código: 012.32-0001.

## Nota

- O sistema possui uma sequencia de registro de produtos para a máscara do produto referente a Grupo e Marca. No ultimo exemplo, ao trocar a marca, o sequencial tem um controle diferente da máscara já existente.

- Pode ser utilizado somente o código do Grupo ou da Mascara para ser utilizado no nome do produto.

- Não pode haver entre os caracteres de sequencia de produto (X) caracteres de pontuação. Exemplo de forma incorreta: XX.XX.

- Caso o código do grupo o marca for menor que o tamanha da máscara, será preenchido com zeros a esquerda para completar o tamanho da máscara.

- Caso o código do grupo possua ponto, a mascara irá desprezar este caractere.

## Onde Faz?

1. 2. Acessar o menu Elementos Fundamentais > Estrutura Interna > Empresas.

## Como Faz?

1. 3. Alterar (![](images/liblibBotaoAlterar12.png))o cadastro da empresa desejada.

- Acessar a aba Configurações Produtos.

- Marcar a opção Considera Cod. Grupo no Cod. Fam. Produto.

- Preencher o campo Máscara Cod. Família Produto com a máscara desejada.

- Confirmar alteração.

Após configurado, é necessário fechar e abrir o sistema novamente.

## Nota

Ao marcar este parâmetro, o sistema irá alterar a localização do campo Marca Produto para o cabeçalho da Família produto.

Será apresentada a tela:

![](images/liblib42428_FamiliaProduto1.png)

Tela Família Produtos Ativo.

Cadastrando um produto

## Como Faz?

1. 4. Ao cadastrar um novo produto, você irá selecionar primeirámente a Família Grupo e depois a Marca do produto. Ao fazer a seleção, o sistema irá informar o código gerado do produto. Caso o código seja alterado e a máscara não não seja compatível com a máscara cadastrada na empresa, o sistema não irá permitir gravar o produto.

Se a máscara possuir apenas a Família Grupo do produto, ao selecionar o mesmo, o sistema já irá preencher o campo código. O mesmo ocorre para o campo Marca.
