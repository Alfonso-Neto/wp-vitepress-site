# Prioridade Lista de Preço

![](lib/NewItem2637.png)

Prioridade na Lista de Preços

Caminho da Tela: Elementos Fundamentais > Configurações Gerais > Parâmetros Filial > Vendas > Documentos de Vendas

Definir a Prioridade de lista de Preço

![](images/ParamFilialPrioridadeLisPrevo.png)

![](images/11nota.jpg) Necessário ter cuidado com informações duplicadas, ou seja, quando existir várias listas de preço, que o cliente, categoria, representante, tipo de documento, estádo, filial não esteja cadastrado em mais de uma lista de preço, neste caso, não se poderá garantir a sequencia abaixo de busca da Lista de preço

Caso se deseje criar lista de preço por estádo, é necessário ter a filial informada no cabeçalho da lista de preço.

Caso existe variações de preço por tipo de documento, estádo e categoria, ideal é não cadastrar um Item Tabela para a filial.

Para utilizar lista de preço por estádo é necessário que a lista de preço possua Filial em seu cabeçalho

1. Verifica se o parâmetro acima, estiver Prioridade [ Cliente - Representante – Filial ], senão for este parâmetro, será feito o passo 15;

2. Verifica se existe uma lista de preço onde o a filial do cabeçalho é a mesma filial do pedido, se existe segue o passo 3

3. Verifica o cliente do pedido, ser não possuir item tabela de preço cadastrado na lista de preço encontrada no passo 2, será feito o passo 4;

4. Verifica categoria do cliente informado no pedido, existindo categoria, se não possuir um item tabela de preço para está categoria, cadastrado na lista de preço encontrada no passo 2, será feito o passo 5;

5. Verifica o tipo de documento utilizado pedido, se não possuir item tabela de preço cadastrado e a filial está sem item tabela, cadastrado na lista de preço encontrada no passo 2, será feito o passo 6

6. Verifica o estádo do cliente informado no pedido, se não possuir item tabela cadastrada na lista de preço encontrada no passo 2, será feito o passo 7;

7. Verifica o representante do pedido, se não possuir cadastrado um item tabela de preço cadastrado na lista de preço encontrada no passo 2, será feito o passo 8;

8. Verifica a identificação da Filial do pedido, se não possuir um item tabela de preço cadastrada na lista de preço encontrada na filial do passo 2, será feito o passo 9;

9. Verifica se possui alguma lista de preço sem filial cadastrada no cabeçalho, encontrando será feito o passo 10;

10. Verifica o cliente do pedido, se não possuir item tabela de preço cadastrado na lista de preço encontrada no passo 9, será feito o passo 11 ;

11. Verifica o cliente do pedido, se possui categoria cadastrada, existindo ele verifica se não possui um item tabela de preço para está categoria, cadastrado na lista de preço encontrada no passo 9, será feito o passo 12;

12. Verifica o representante do pedido, se não possuir cadastrada um item tabela de preço cadastrado na lista de preço encontrada no passo 9, será feito o passo 14;

13. Verifica a identificação da Filial do pedido, se não possuir item tabela de preço cadastrada, a lista de preço encontrada na filial do passo 9, não trará item tabela de preço;

14. Verificar o parâmetro Prioridade Lista de Preço for [ Representante – Cliente – Filial], senão faz o passo 25;

15. Verifica se existe uma lista de preço onde o a filial do cabeçalho é a mesma filial do pedido, se existe segue o passo 16

16. Verifica o representante do pedido, se não possuir um item tabela cadastrada na lista de preço encontrada no passo 15, será feito o passo 17;

17. Verifica o cliente do pedido, se não possuir um item tabela de preço cadastrado na lista de preço encontrada no passo 15, será feito o passo 18;

18. Verifica o tipo de documento utilizado no pedido, se não possuir um item tabela de preço cadastrado, na lista de preço encontrada no passo 15, será feito o passo 19;

19. Verifica a identificação da Filial do pedido, se não possuir item tabela de preço cadastrada, a lista de preço encontrada na filial do passo 15, será feito o passo 20;

20. Verifica se possui alguma lista de preço sem filial cadastrada no cabeçalho, encontrando será feito o passo 21;

21. Verifica o representante do pedido, se não possuir um item tabela cadastrado na lista de preço encontrada no passo 20, será feito o passo 22;

22. Verifica o cliente do pedido, se não possuir item tabela de preço cadastrado na lista de preço encontrada no passo 20, caso não existe será feito o passo 23;

23. Verifica o tipo de documento utilizado pedido, se não possuir item tabela de preço cadastrado, na lista de preço encontrada no passo 20, será feito o passo 24 ;

24. Verifica a identificação da Filial do pedido, se não possuir item tabela de preço cadastrada na lista de preço encontrada na filial do passo 20, não trará item tabela de preço;

25. Verificar se o parâmetro acima, estiver Prioridade:[ Representante – Cliente/Tipo Documento – Filial ]

26. Verifica se existe uma lista de preço onde o a filial do cabeçalho é a mesma filial do pedido, se existe segue o passo 27

27. Verifica o representante do pedido, se não possuir um item tabela de preço cadastrado na lista de preço encontrada no passo 26, será feito o passo 28;

28. Verifica o cliente do pedido, se não possuir um item tabela de preço cadastrado na lista de preço encontrada no passo 26, caso não existe será feito o passo 29;

29. Verifica o cliente do pedido possui categoria cadastrada, se não possuir um item tabela de preço para está categoria na lista de preço encontrada no passo 26, será feito o passo 30;

30. Verifica o estádo do cliente utilizado no pedido, se não possuir um item tabela cadastrada na lista de preço encontrada no passo 26, será feito o passo 31;

31. Verifica a identificação da Filial do pedido, se não possuir um item tabela de preço cadastrada na lista de preço encontrada no passo 26, caso não exista, será feito o passo 32;

32. Verifica se possui alguma lista de preço sem filial cadastrada no cabeçalho, encontrando será feito o passo 33;

33. Verifica o representante do pedido, não possuir cadastrada um item tabela de preço cadastrado na lista de preço encontrada no passo 32, será feito o passo 33;

34. Verifica o cliente do pedido, se não possuir item tabela de preço cadastrado na lista de preço encontrada no passo 32, será feito o passo 35;

35. Verifica o cliente do pedido possui categoria cadastrada, se não possuir item tabela de preço para está categoria, cadastrado na lista de preço encontrada no passo 32, será feito o passo 36;

36. Verifica o tipo de documento utilizado pedido, se não possuir item tabela de preço cadastrado, na lista de preço encontrada no passo 32, caso não exista, será feito o passo 37;

37. Verifica a identificação da Filial do pedido, se não possuir item tabela de preço cadastrada, a lista de preço encontrada na filial do passo 32, caso não exista, não trará item tabela de preço;
