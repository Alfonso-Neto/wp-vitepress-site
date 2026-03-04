# Consistência do Perfil Tributário

![](lib/NewItem2637.png)

## Introdução

Realizada implementação para configurar o Perfil Tributário e o Tipo de Movimentação por Cliente.

## Onde faz?

## 1.1. Acessar o menu Elementos Fundamentais > Impostos > Tipo Movimentação X Perfil Tributário.

## Como faz?

1. 2. Foi implementado caso de uso para configurar o Perfil Tributário que pode variar de acordo com o Tipo de Movimentação.

Será apresentada a tela:

![](images/NewItem764.png)

Tela Tipo Movimentação X Perfil Tributário.

## Onde faz?

## 1.3. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como faz?

1. 4. Este cadastro de perfil tributário deve ser configurado no cadastro do cliente/parâmetro tributação cliente.

Podem ser configurados vários Tipos de Movimentação X Perfil e um deles ser o padrão ou tipos de movimentação sem nenhum padrão. Quando não houver padrão os campos Contribuinte de ICMS e Consumidor final serão assumidos do parâmetro Tributação Cliente Vigente.

Será apresentada a tela:

![](images/NewItem2134.png)

Tela Clientes.

## Onde faz?

1. 5. Acessar o menu Vendas > Pedidos de Vendas > Registrar Pedidos Vendas.

## Como faz?

1. 6.  Neste caso de uso o usuário deve clicar ![](images/NewItem2135.png) do Tipo Movimentação.

Os tipos de movimentação podem ser informados no cabeçalho do documento, ou no item de acordo com as configurações disponíveis nos tipos de documentos.

- Cotação de Venda, Pedido Venda, Nota Venda e Remessa Saída.

Será apresentada a tela:

![](images/NewItem2132.png)

Tela Tipo Movimentação.

## Nota

Para os clientes que não tem um tipo de movimentação cadastrada não é necessário ter configurado a apresentação do tipo de movimento no tipo de documento, ou seja o tipo de movimentação será obrigatório em tipos de documentos que podem ter tipo de movimentações variadas.

- Uma Nota de Venda pode ter vários itens sem nenhum tipo de movimentação definido e um item com tipo de movimentação Bonificação.

- Uma Nota de Venda pode ter vários itens sem nenhum tipo de movimentação e um item com tipo de movimentação venda para consumo.

- Uma Nota de Remessa de Saída pode ter um único item com um tipo de movimentação amostra com calculo de diferencial de alíquota.

- As nomenclaturas do cadastro do tipo de movimentação é livre, ou seja termos familiares aos usuários.

- No cadastro de Tributação Produto pode ser configurado tributação por UF com tipo de movimentação para determinar classificação tributária e CFOP específica para o tipo de movimentação.
