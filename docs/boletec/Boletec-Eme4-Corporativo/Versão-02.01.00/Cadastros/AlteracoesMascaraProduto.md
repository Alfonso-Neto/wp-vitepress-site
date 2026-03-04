# Alterações Máscara Produto

![](lib/NewItem2637.png)

## Introdução

Nas Configurações Produtos o parâmetro Considera Cod. Grupo no Cod. Fam. Produto, quando o mesmo estiver selecionado será necessário informar uma máscara que irá utilizar para formar o Cód. Família Produto.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Estrutura Interna > Empresas.

## Como faz?

1. 2. Na aba Configurações Produtos pode-se visualizar o parâmetro Considera Cod. Grupo no Cod. Fam. Produto.

Quando este parâmetro está ligado é necessário informar uma máscara que será utilizada para montar o Cód. Família Produto.

Será apresentada a tela:

![](images/NewItem114.png)

Tela Empresas Configurações Produtos.

Ao marcar o parâmetro Considera Cod. Grupo no Cod. Fam. Produto, ao confirmar a Empresa a Máscara Cod. Família Produto não poderá estár vazia.

Conforme podemos notar a máscara acima Máscara Cod. Família Produto contém os seguintes caracteres GGGGGGGGMMMMXXX que significam:

G –  8 Dígitos para o Código do Grupo do Produto.

M – 4 Dígitos para a Marca da Família Produto.

X – 3 Dígitos de Sequência que gerada automaticamente a partir dos cadastros anteriores efetuados para os Código do Grupo do Produto e Marca Fam. Produto.

A ordem dos caracteres acima é obrigatório para poder ser feito o controle e validação da máscara e para gerá-la de forma correta.

Nem todos os caracteres são obrigatórios na máscara, podendo ser MMXXX, GGGGGMM, GGGGG-O, porém devem seguir a sequência requerida e deve-se sempre lembrar que para gerar os números da Sequência X são utilizados os campos Código do Grupo do Produto e Marca Fam. Produto respectivamente G e M, assim sem este caracteres na máscara a Sequência X gerada não será lógica.

Ao inserir um novo item e dependendo da máscara requerida, ao inserir o Cód. Fam. Grupo, a Marca e a Origem será gerado um Cód. Fam. Prod. Conforme máscara:

Será apresentada a tela:

![](images/NewItem115.png)

Tela Empresas Configurações Produtos Máscara Cod. Família Produto.

A partir da máscara mostrada acima, será gerado o seguinte código.

Será apresentada a tela:

![](images/NewItem116.png)

Tela Família Produtos Ativos.

Como pode-se notar os 6 primeiros dígitos são a Família Grupo 00.012 com os pontos e com 5 dígitos G da máscara, os próximos 2 dígitos são da Marca 02 com carácter / anteriormente ao M conforme máscara, os próximos 3 dígitos são da Sequência gerada a partir da junção dos códigos da Família Grupo  e da Marca com caracteres especiais 00.012/02-001.
