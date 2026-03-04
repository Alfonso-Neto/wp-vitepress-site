# Prazo Médio e Taxa Diária

![](lib/NewItem2637.png)

## Introdução

Implementado os parâmetro Considerar Frete CIF Para Calculo do Desconto Comissão, Considerar Prazo Médio Para Calculo do Desconto Comissão, Prazo Médio Comissão/Margem Luco e Taxa Diária Comissão/Margem Lucro.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Vendas > Vendas.

## Como Faz?

1. 2. Para que o cálculo da comissão considere o Prazo Médio e Taxa Diária nas Faixas de Desconto, é necessário configurar nos parâmetros empresa vendas os parâmetros abaixo.

Será apresentada a tela:

![](images/NewItem843.png)

Tela Parâmetros Empresa.

## Nota

Os Dias para prazo Médio e Taxa Diária somente serão utilizados para o calculo da comissão caso os dois parâmetros estejam ligados:Considerar Frete CIF Para Calculo do Desconto Comissão e Considerar Prazo Médio Calculo Desconto Comissão.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas.

## Como Faz?

1. 4. Após efetuar as configurações acima, deve configurar o Parâmetro Item Produto nas Configurações do Tipo de Documento para calcular Margem Lucro e para Considerar Valores Proporcionais Calculo M.Lucro.

Será apresentada a tela:

![](images/NewItem844.png)

Tela Pedido Venda.

## Nota

Fórmulas.
% Frete = Valor Frete / Valor Liquido - Frete Dados Entrega Documento (CIF).

% Prazo Médio = ((Soma dos dias das parcelas / quantidade de parcelas) - Dias para considerar prazo médio) taxa diária.
% Desconto = ((Valor Bruto - (Valor Liquido - % Frete - % Prazo Médio)) / Valor Bruto) 100.
