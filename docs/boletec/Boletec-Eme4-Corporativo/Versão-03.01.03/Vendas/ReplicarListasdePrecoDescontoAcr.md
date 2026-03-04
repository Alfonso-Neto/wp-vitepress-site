# Replicar Listas de Preço Desconto/Acréscimo Grupo Produtos

![](lib/NewItem2637.png)

Replicar Listas de Preço Desconto/Acréscimo Grupo Produtos

Implementado a opção de poder cadastrar % de desconto/Acréscimo por Grupo de Produto, Produtos, Grupo de Serviço e Serviço para determinada identificação. A configuração de %Desconto/Acréscimo deve ser feito em uma lista de preço Genérica. Após configurar lista para cada identificação, poderá ser atualizado a partir de uma lista de origem ( Genérica ) a lista destino ( especifica ) aplicando-se o desconto/Acréscimo configurado.

Pré Requisito

1. Necessário possuir um lista de preço genérica contendo todas as identificações que irão possuir item tabela de preço especifica para realizar o cadastro dos % Desconto/Acréscimo.

2. Necessário Criar uma Lista de preço para cada Identificação que possuir % Desconto/Acréscimo cadastrado

Utilização

Sugestão é criar uma lista de preço que possui um item tabela de preço base, e que cada cliente possui um item tabela de preço diferente, conforme exemplo que segue abaixo.

Exemplo da Tabela de Preço

![](images/TabelaPreco.png)

Registrando lista de preço Genérica

1. Criar uma lista de preço genérica

2. Informar as identificações com suas respectivas Itens Tabela de preço

3. Abaixo da identificação existe o detalhe, onde poderá ser informado o % Desconto/Acréscimo por Família Grupo Produto, Produto, Família Grupo Serviço e Serviço

![](images/11nota.jpg)Quando for desconto deve ser preenchido com sinal [ - ], e quando Acréscimo sem sinal

![](images/RegistrarListaPrecoProduto.png)

4. Incluir os produtos que farão parte da lista de preço, junto com seu preço base

![](images/ListaPreco.png)

Registrar Lista de Preço Cliente A

Neste exemplo será demonstrado como Registrar a Lista de preço pro cliente, onde na atualização de preço não será incluso nenhum produto, apenas será atualizado o preço.

1. Registrar Lista de preço Informando na aba Identificações o cliente

![](images/ListaPrecoCliente.png)

2. Na aba Produtos incluir os produtos que pertencerão a lista de preço

![](images/ListaClienteAProdutos.png)

Atualizando a Lista de Preço Cliente A

Caminho da Tela: Vendas Administração de Preços > Atualizar Lista de Preço

Foi criado dois novos parâmetros

|  |  |
| --- | --- |
| Utiliza % Acréscimo/Desconto Famílias identificações | Quando esse parâmetro estiver marcado o campo % Reajuste e %Desconto ficará desabilitado. No momento da atualização de preços será utilizado os % cadastrados na Lista de preço genérica no detalhe da identificação, e o filtro  será a Identificação da Lista de Origem com a Lista destino. |
| Não Incluir Produto/Serviço | Com este parâmetro marcado não serão incluídos os Produtos na tabela de destino, apenas fará atualização do preço de venda. |

![](images/AtualizarlistaPreco1.png)

Resultado após atualização da Lista de preço, notem que apenas foi atualizado o preço e não foi incluso nenhum produto

![](images/ListaPrecoAposAtualizacao.png)

Registrando Lista de Preço Cliente B

Neste exemplo será mostrado como Registrar a Lista de preço pro cliente, onde na atualização será incluso os produtos da lista de origem e fará atualização do preço

1. Registrar lista de informando o cliente na aba identificação

2. Não precisa informar os produtos, pois na atualização os produtos será incluídos

![](images/ListaPrecoClienteB.png)

Atualizando Lista de Preço Cliente B

Neste exemplo será utilizado o parâmetro [ Não Incluir Produto/Serviço ]

![](images/AtualizarListaPreco2.png)

Resultado após atualização da Lista de preço, onde os produtos foram inclusos e tiveram seus preços atualizados.

![](images/ListaPrecoClienteBAposAtualizacao.png)
