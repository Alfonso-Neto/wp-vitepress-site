# Baixas de Estoques por Centros de Custo

![](lib/NewItem2637.png)

RELATÓRIO DE Baixas de Estoques por Centros de Custo

Listar as baixas de estoque ocorridas no tipo de documento de estoque que são:

- Saída de Transferência entre Filiais

- Saída de Transferência Interna

- Consumo Direto

- Inventário Saída

Filtros

|  |  |
| --- | --- |
| Período de Emissão | Período de emissão dos documentos de baixa de estoque - Por Sugestão traz a data de inicio do mês atual até data atual |
| Filial | Filial da Movimentação |
| Família Grupo | Grupo de Produtos da movimentação |
| Produto | Produtos da movimentação |
| Centro de Custo | Centro de custo da movimentação |

Agrupamentos:

|  |  |
| --- | --- |
| 1º Nível | Código Filial |
| 2º Nível | Código Centro de Custo |
| 3º Nível | Código Produto |

Ordenação:

|  |  |
| --- | --- |
| 1º Nível | Código Filial |
| 2º Nível | Código Centro de Custo |
| 3º Nível | Código Produto |
| 4º Nível | Data de Emissão Documento |

Campos Listados:

|  |  |
| --- | --- |
| Tipo Documento | Lista Código do tipo de Documento , separado por [ - ], a descrição do Tipo de Documento da movimentação |
| Data | Data de Emissão do documento de Baixa |
| Quantidade | Quantidade movimentada, com 6 casas decimais. |
| Valor Unitário | Valor Unitário informado na movimentação, com 6 casas decimais. |
| Valor Total | Valor total da movimentação, listando com 4 casas decimais. |

![](images/11nota.jpg) Quantidade de casas decimais está de acordo com o banco de dados. Caso suprimido essas casas decimais o relatório ficará em divergência, nos casos de movimentações que possuir 6 casas decimais.

Relatório Impresso

![](images/RelBaixaEstoqueCentroCusto.png)
