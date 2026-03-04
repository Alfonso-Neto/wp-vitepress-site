# Processo Comissão por Representante

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite modificar o cálculo de comissão pela faixa de desconto, onde a mesma precisa ser por tipo de representante. Também implementado mecanismo para os Descontos de Verbas e para determinados clientes, o sistema não irá calcular a comissão pela faixa de desconto.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Relacionamentos > Representantes.

## Como Faz?

1. 2. Implementado parâmetro É Vendedor Externo no cadastro do representante. Este parâmetro será necessário para diferenciar os representantes de vendedores interno e vendedores externos.

Será apresentada a tela:

![](images/NewItem911.png)

Tela Representantes.

## Onde Faz?

1. 3. Acessar o menu Vendas > Manutenção Comercial > Definir Tabelas Comissões.

## Como Faz?

1. 4. No cadastro das tabelas de comissão, foi implementado o campo Tipo Representante para diferenciar as faixas de descontos por tipo de representante.

Será apresentada a tela:

![](images/NewItem912.png)

Tela Tabelas Comissões.

## Onde Faz?

1. 5. Acessar o menu Vendas > Manutenção Comercial > Definir Tabelas Comissões.

## Como Faz?

1. 6. Para os clientes especiais que não desejar que o sistema calcule a comissão utilizando a faixa de desconto, foi implementado o parâmetro Não Calcular Comissão Por Faixa Desconto.

E para os Descontos de Verbas foi implementado uma guia dentro do cadastro das tabelas de comissão. Quando o sistema calcular a comissão para está identificação, o sistema irá aplicar um desconto sobre a base de cálculo da comissão.

Será apresentada a tela:

![](images/NewItem913.png)

Tela Tabelas Comissões.
