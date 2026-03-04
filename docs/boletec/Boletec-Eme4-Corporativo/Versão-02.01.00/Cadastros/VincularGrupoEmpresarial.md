# Vincular Grupo Empresarial

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que ao cadastrar uma nova identificação verifique se contém grupo empresarial cadastrado com a mesma raiz do CNPJ incluído, caso houver irá vincular a nova identificação como empresa do grupo.

Caso não encontre grupo empresarial para está pessoa jurídica, deve-se verificar se existem outras identificações com a mesma raiz e neste caso deve-se incluir um novo Grupo empresarial com a Identificação cadastrada e colocá-la como empresa do grupo e vincular as outras identificações com o mesmo CNPJ raiz no novo grupo empresarial.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como Faz?

1. 2. Implementado novo parâmetro Vincular Automat. Ident. ao Grupo Empresarial.

Será apresentada a tela:

![](images/NewItem815.png)

Tela Parâmetros Empresa.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Relacionamentos > Pessoas Jurídicas.

## Como Faz?

1. 4. Quando o parâmetro acima estiver ligado, ao cadastrar uma nova identificação, será efetuado a verificação de um grupo empresarial com a mesma raiz de CNPJ e será efetuado o vinculo da identificação cadastrada como empresa do grupo.

Será apresentada a tela:

![](images/NewItem818.png)

Tela Pessoas Jurídicas.

## Nota

No caso de não encontrar um grupo empresarial cadastrado com a mesma raiz do CNPJ incluído, serão seguidos os passos.

Pesquisar se já existem identificações com a mesma raiz CNPJ incluído.

Incluir a nova identificação como novo grupo empresarial e também como empresa do grupo

Incluir as outras identificações com mesma raiz CNPJ como Empresas do Grupo do novo Grupo Empresarial.
