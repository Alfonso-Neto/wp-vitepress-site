# Cálculo de estoque Regulador

![](lib/NewItem2637.png)

Cálculo de estoque Regulador

Cálculo do estoque regulador atualiza o estoque máximo e estoque mínimo levando em consideração toda movimentação de saída de estoque ( venda/consumo na produção entre outros)

Configurações

Caminho da Tela: Estoque > Cálculo Estoque Regulador > Configurar Cálculo Estoque Regulador

A configuração de cálculo deverá ser feita por filial. Poderá ser configurado por grupo de produto ou por produto. A fim de simplificar no nosso exemplo será feito por produto

|  |  |
| --- | --- |
| Produto | Código e nome do Produto |
| % Margem de Segurança | Será acrescido sobre a médio de consumo do produto |
| Tempo Produção | Nesse momento não é utilizado em cálculo |
| Dias Cobert. Estoque Min | Quantidade de dias que o estoque consegue cobrir as demandas futuras, sem haver a necessidade de compra, ou seja, o tempo que o produto leva para sair do estoque. |
| Dias Cobert. Estoque Max | Quantidade de dias que o estoque consegue cobrir as demandas futuras, que produto estárá com estoque máximo, ou seja, o tempo que o produto leva para sair do estoque mantendo o estoque máximo. |
| Qtde Mês Pra Frente | Consumo dos meses anterior para frente do ano anterior. Exemplo. Mês base é Outubro/2017 considerando 3 meses, será buscado médio de vendas de nov/2016, dez/2016 e jan/2017 |
| Qtde Mês Pra Tras | Consumo dos meses anterior para frente do ano anterior. Exemplo. Mês base é Outubro/2017 considerando 3 meses, será buscado médio de vendas de nov/2016, dez/2016 e jan/2017 |

![](images/ConfCalculoEstRegulador.png)

Utilização

Caminho da tela: Estoque > Cálculo Estoque Regulador > Calcular Estoque Regulador

![](images/CalcularEstoqueRegulador.png)

1. Informar Configuração a ser utilizada

2. Mês de competência que será feito o cálculo

3. Efetuar o cálculo através do botão [ Calcular Regulador ]

4. Sistema irá gerar o cálculo preenchendo no grid os campos Estoque Mínimo é estoque máximo, caso usuário queirá ajustar os valores calculados, poderá editar pelo grid esse campos. ![](images/11nota.jpg) Pelo fato do Grid permitir edição, não poderá ser feito filtro no mesmo apenas digitando o campo, é necessário utilizar o botão direito do mouse [ Editar Filtro Rápido ]

5. Após checagem de valores, é necessário clicar no botão [ Efetivar Regulador ], somente poderá gravar o cálculo com competência maior que o anterior, caso usuário tentar fazer com competência menor, será apresentada a seguinte mensagem:[ Não é possível efetivar Cálculo de Estoque Regulador com Mês de Competência anterior ao último cálculo!].

6. Na efetivação do cálculo, será atualizado no papel estoque do produto os campos Estoque Mínimo e Estoque Máximo, e os valores que estáva ali serão gravados como históricos serão alimentados nos campos [ Estoque Máximo Atual] e [ Estoque Mínimo Atual], no caso do ultimo cálculo ser excluído esses valores possam retornar para [ Estoque Mínimo ] e [ Estoque máximo ] do papel estoque do produto.

7. Os cálculos serão gravados no sistema, para acessar é necessário clickar ícone [ Mostrar Navegador ]![](images/11nota.jpg) Na imagem acima mostra onde se encontra o botão do ícone citado.

Cálculo poderá ser excluído de ordem decrescente, ou seja sempre o último período gerado. Caso usuário tente excluir um cálculo que não seja o último, será apresentado a mensagem [ Não é possível excluir Cálculo de Estoque Regulador anterior ao último! Exclua em ordem decrescente para retornar o Estoque Mínimo e Máximo dos produtos. ]

![](images/NavegadorCalculoEstRegulador.png)

Fórmula do Calculo

Mês base: Out/2017

|  |  |
| --- | --- |
| Parametros Grupo/Produtos | |
| % Margem Segurança | 25% |
| Dias Cob Est Minimo | 20 |
| Dias Cobr est Max | 50 |
| Qtde Mês pra Frente | 2 |
| Qtde Mês pra Tras | 3 |

![](images/11nota.jpg) Consumo será sempre  as movimentações de estoque  de saída

|  |  |
| --- | --- |
| Calculo estoque Minimo |  |
| Consumo Pra Frente ano anterior  [ soma do consumo  Nov/2016 e Dez/2016  ] | 306 |
| Media Consumo pra frente ano anterior  [ soma do consumo  ( nov/16 + dez/16)/Qtde Mês pra Frente ] | 191,25 |
| Consumo Ultimos Meses [ soma do consumo jul/17, ago/17 e set/17 ] | 554 |
| Media Consumo ultimos meses [ (jul/17 + ago/17 + set/17)/Qtde Mês pra Traz ] | 230,8333333 |
| Media consumo  [ (Consumo Pra Frente + Consumo pra Traz)/2 ] | 211,0416667 |
| Media Diaria [ Media consumo/30 ] | 7,034722222 |
| Estoque Minimo [Media Diaria \*Dias Cob Est Minimo] | 140,6944444 |
| Estoque Máximo [Media Diaria \*Dias Cob Est Máximo] | 351,7361111 |

[Dowload](http://www.multsistemas.com.br/boletec/download/ConferenciaEstoqueRegulador.xlsx) Planilha de conferência de Cálculo
