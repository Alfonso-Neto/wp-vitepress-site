# Importação Ajuste Preço

![](lib/NewItem2637.png)

## Introdução

Implementada rotina para atualizar o Preço de Custo do produto através de importação .txt .

## Onde Faz?

## 1.1. Acessar o menu Integração Externa > Integração Padrão > Importações.

## Como Faz?

1. 2. Para se utilizar é necessário:

- Que o nome do arquivo gerado seja PRODCUS.TXT.

- Tenha cadastrado layout LayoutImpPadM3 para executar as importações.

- Ter o código do tipo de operação cadastrado do padrão de movimentação de estoque Ajuste Preço Custo e com tipo de documento vinculado.

Irá gerar um único documento com a data da máquina com os itens a serem atualizados o preço de custo.

Que o arquivo texto tenha a seguinte estrutura separado por | (Pipe):

1)Código do Tipo de Operação – Com o tipo de operação cadastrado para o padrão Ajuste Preço Custo vinculado a um tipo de documento do mesmo.

2) Código da Filial

3) Código do Produto

4) Preço de Custo

- Os campos abaixo foram implementados na versão 18642 e devem ser informados juntos, ou não informa nenhum, ou informa os 3.

5) Valor ICMS ST Médio Unitário

6) Quantidade Saldo ICMS ST Médio

7) Base ICMS ST Médio

Exemplo:

|222|1|ZT904|10,50|10,50|400|400|

|222|1|ZT905|30,50|30,50|400|400|

Será apresentada a tela:

![](images/NewItem2109.png)

Tela Importações.
