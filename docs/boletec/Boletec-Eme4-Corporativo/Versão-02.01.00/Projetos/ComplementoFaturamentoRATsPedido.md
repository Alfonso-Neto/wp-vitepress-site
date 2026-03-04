# Complemento Faturamento RATs Pedido Vendas

![](lib/NewItem2637.png)

## Introdução

Implementado relatório similar ao de complemento que irá gerar as informações para que o sistema grave nas Informações Complementares de Outros Dados do Pedido de Vendas no momento do faturamento das Rats. Dentro do cadastro dos clientes, dentro de condições especiais do cliente será criado um vínculo para o Formato Padrão de Geração das Informações Complementares no Faturamento das Rats.

Dentro destes relatórios é possível montar o layout de cada um dos clientes coletando informações como Código Projeto, Descrição Projeto, Nome Cliente, Código Cliente, Data Início Faturamento, Data Fim Faturamento, Recursos, Funções, Horas Recursos, Valores Recursos, Número do Pedido, Forma de Pagamento, Nome Banco, Agência, Número Conta, Data Vencimento, Valor Líquido, Mês referência, Data de Emissão, Valor Total Pedido.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como Faz?

1. 2. Implementado o parâmetro Formato Complemento.

Será apresentada a tela:

![](images/NewItem1145.png)

Tela Parâmetros Empresa.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como Faz?

1. 4. Neste caso de uso foi implementado o parâmetro Condições Especiais.

O Complemento de RAT foi implementado no modelo DataWareHouse, família Data Ware House Projetos acessando os dados das tabelas de RAT e Docto. Pedido de Vendas.

Será apresentada a tela:

![](images/NewItem1146.png)

Tela Clientes.

## Onde Faz?

1. 5. Acessar o menu Projetos > Gerar Faturamento RAT.

## Como Faz?

1. 6. O formato de complemento será executado após a geração do Pedido de Vendas no Faturamento das RATs e seu retorno será utilizado para preencher o campo Informações Complementares do Pedido gerado.

Será apresentada a tela:

![](images/NewItem1147.png)

Tela Gerar Faturamento RAT.
