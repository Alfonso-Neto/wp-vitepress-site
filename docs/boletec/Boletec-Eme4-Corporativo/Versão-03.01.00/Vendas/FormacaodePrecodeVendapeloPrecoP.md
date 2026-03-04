# Formação de Preço de Venda pelo Preço Ponderado Família Grupo

![](lib/NewItem2637.png)

Formação de Preço de Venda pelo Preço Ponderado Família Grupo

Este custo médio ponderado é tratado mensalmente pelo Manufatura e por grupo de produtos , este será levado para o M3. Ou seja, se tiver um Grupo Gelatinas , todas as gelatinas do grupo, independente de sabor terá um único custo médio ponderado de acordo com a quantidade produzida do manufatura.

O custo médio sempre será retornado do manufatura, filtrando o código da família grupo do produto (caso não encontre será procurado recursivamente nos subgrupos superiores) e a unidade padrão de vendas do grupo,
 e ordenando pelo último período fechado, ou seja, último mês de fechamento.

O custo retornado será utilizado na formação de preços.

![](images/11nota.jpg)Quando houver mais de uma Filial, caso a Lista de preço de formação não possuir filial preenchida, é necessário que unidade padrão de venda das duas filiais sejam igual a unidade retornada no manufatura. Caso encontre apenas em uma filial a unidade igual, sistema retornará mensagem de que não encontrou o preço de custo.

Configurações

Acesso a base do manufatura

Caminho da Tela: Produção > Integração Manufatura > Parâmetro Manufatura

![](images/ConexaoManufatura.png)

Utilização

Caminho da Tela : Vendas > Administração de Preços > Configuração Índices Formação Preço por Lista

Necessário seguir as configurações abaixo:

|  |  |
| --- | --- |
| Tipo Fórmula | Indexador |
| Tipo Preço Formação | Custo médio Ponderado por Família ( Manufatura ) |

![](images/ConfIndiFormPrecoCustoPonderado.png)
