# Permitir selecionar filial em cotação e pedido de venda simplificado

![](lib/NewItem2637.png)

## Introdução

Criado parâmetro para permitir que o usuário possa alterar a filial dos documentos de vendas simplificados. Este parâmetro permite que o usuário fique com mais de uma filial ativa ao mesmo tempo, podendo selecionar no momento da venda (cotação ou pedido) a qual filial que a mesma se refere.

Para que seja possível selecionar a filial nas cotação e pedidos de vendas simplificados, é necessário efetuar duas configurações. A primeirá delas é referente ao cadastros das filiais liberadas para o usuário, na qual deve possuir uma assinalada como padrão. A segunda é que no cadastro de usuários foi criado um novo parâmetro, para permitir que este selecione a filial no documento.

## Cadastro de Usuários

Deve-se configurar uma filial padrão para o usuário. Esta configuração é necessária para que ao emitir a cotação ou pedido de venda simplificado, o sistema busque o tipo de documento da filial padrão para atribuir ao tipo de documento da cotação/pedido.

## Onde Faz?

1. 1. Acessar o menu Segurança > Usuários.

## Como Faz?

1. 2. Alterar o usuário desejado.

- Acessar a aba Filiais.

- Alterar o registro da filial que deseja tornar padrão.

- Marcar o parâmetro Padrão.

Parâmetros de Usuários

Neste caso de uso deverá ser assinalada a opção para que o usuário possa selecionar a filial desejada ao lançar a cotação/pedido de venda simplificado.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros do Usuário.

## Como Faz?

1. 4. Alterar o usuário desejado.

- Acessar a aba Vendas.

- Acessar a aba Geral.

- Marcar a opção Permite Informar Filial Cot./Pedido Simplificado.

Após efetuada as configurações é necessário fechar e abrir o sistema novamente.

## Nota

É necessário que esteja configurado nos parâmetros de filiais da filial padrão, o tipo de documento para os documentos simplificados de pedido de venda e cotação de venda. Para verificar estás configurações, acesse o seguinte caso de uso.

## Onde Faz?

1. 5. Acessar o menu Elementos Fundamentais > Parâmetros Filiais > Vendas > Documento Vendas, Aba Pedido Venda Simplificado e aba Cotação Venda Simplificada.
