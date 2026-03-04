# Carregar Itens Remessa para Retorno

![](lib/NewItem2637.png)

Carregar Itens Remessa para Retorno

Tem por Objetivo gerar notas de retorno com maior agilidade

Caminho da Tela: Remessas > Carregar Itens Remessa para Retorno

![](images/CarItemRemessaRetorno.png)

Funcionalidades

oSomente irá transportar itens produtos;

oPossibilidade de selecionar os itens que se deseja ser transportado para nota de retorno, transportando o saldo por Inteiro;

- Para transportar o saldo parcial, necessário geração da nota como [ Digitado ], para posterior alteração na quantidade no documento gerado

oSomente será apresentado no grid os itens que possuir saldo a retornar;

oSerá feito o controle de saldo, ou seja, controle do saldo a retornar.

■![](images/11nota.jpg) Para que esse controle seja feito o tipo de documento de retorno deverá possuir integração [ Vendas ]

Filtros

|  |  |
| --- | --- |
| Emissão | Período de emissão das notas a serem selecionadas, por padrão irá trazer do mês atual |
| Identificação | Selecionar de qual Identificação se deseja aplicar o filtro |
| Tipo de Remessa | Se iá buscar Remessas Enviadas ou Remessas Recebidas |

![](images/CarItemRemessaRetornoFiltro.png)

Dados Geração Nota Retorno

|  |  |
| --- | --- |
| Data Emissão NF | Data que será informado no campo data emissão, por padrão traz data atual |
| Data Entrada/Saída | Data que será informado no campo data Entrada/Saída, por padrão traz data atual |
| Tipo Docto | Selecionar o tipo de Documento a ser utilizado na geração do retorno. É Obrigatório que o tipo documento selecionado possua configurado a série, caso contrário sistema não permitirá gerar a nota |
| Gerar Como Digitado | É possível selecionar através do grid um ou item produto. Para geração, deve ter no mínimo um item selecionado |

![](images/CarItemRemessaRetornoDadosGerao.png)
