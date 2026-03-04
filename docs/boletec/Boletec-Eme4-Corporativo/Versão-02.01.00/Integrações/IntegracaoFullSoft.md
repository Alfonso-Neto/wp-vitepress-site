# Integração FullSoft

![](lib/NewItem2637.png)

## Introdução

Implementação que permite importar os pedidos registrados nos dispositivos móveis dentro do sistema da FullSoft. Também é necessário disponibilizar as informações do M3 em views para que o sistema da FullSoft tenha as informações para fazer a venda pelo dispositivo móvel.

## Onde faz?

1. 1. Acessar o menu Vendas > Importação FullSoft > Tipo Operação FullSoft.

## Como faz?

1. 2. Deverão ser configurados os tipos de documentos que irão aparecer nos dispositivos móveis e as configurações específicas de cada um deles.

Será apresentada a tela:

![](images/NewItem722.png)

Tela Tipo Operação FullSoft.

## Onde faz?

1. 3. Acessar o menu Vendas > Importação FullSoft > Importação Pedidos Vendas

## Como faz?

1. 4. É possível definir um limite de pedidos por execução, se os pedidos devem ser gravados com digitação Confirmado e se devem ser gravados com a data de emissão igual ao dia atual. Nessa tela existe um grid de Ocorrências Importação Pedidos FullSoft e Erros.

Dentro das Ocorrências serão listados os documentos importados com sucesso, contendo o nome do cliente, seu CPF / CNPJ e o valor do documento.

Será apresentada a tela:

![](images/NewItem723.png)

Tela Importação Pedidos FullSoft.

## Nota

Depois que os pedidos foram baixados dos dispositivos móveis para o M3 basta selecionar a opção Executar Importação para que a rotina seja disparada e os pedidos importados para dentro do M3.

Os pedidos importados são mantidos na tabela de integração, mudando apenas o seu campo situação. Os pedidos importados com sucesso terão sua situação alterada de 0 – Normal, para 1 – Importado. Os pedidos com erro terão sua situação alterada para 3 – Erro na Importação, somente quando a opção Limpar Pedidos com Exceção estiver marcada.
