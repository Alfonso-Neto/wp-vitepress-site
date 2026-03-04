# Ajustar Diferença no Cálculo Lançamentos de Partida

![](lib/NewItem2637.png)

## Introdução

Implementada grade contábil utilizando as fórmulas nos atributos de valores para buscar o percentual da conta financeirá em relação ao documento, e ratear os valores dos impostos PIS/COFINS nas contas contábeis de despesas em que estão ligadas as contas financeirás lançadas no documento.

Com está implementação, caso as diferenças oriundas dos arredondamentos dos lançamentos de cada Partida somem uma diferença de 0.01 positivo ou negativo, então atribuirá está diferença no ultimo lançamento.
Ex. Partida: Despesa Pis Documento de Compra: 02-1247

|  |  |  |
| --- | --- | --- |
| Valor | Valor Arredondado | Diferença |
| 104.94 | 104.94 | 0 |
| 28.215 | 28.22 | - 0.005 |
| 166.155 | 266.16 | - 0.005 |

Total = Soma dos Valores(299.32) + Diferença encontrada(-0.001) = 299.32

## Nota

Somente se a Diferença for de 0.01.
