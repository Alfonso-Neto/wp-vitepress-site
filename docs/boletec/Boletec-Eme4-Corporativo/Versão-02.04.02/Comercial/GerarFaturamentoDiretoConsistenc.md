# Gerar Faturamento Direto - Consistência de Saldo

![](lib/NewItem2637.png)

Gerar Faturamento Direto - Consistência de Saldo de Estoque

Antes de ser emitido as notas fiscais referente a carga selecionada, será verificado o saldo de estoque de todos os itens, no caso de não haver saldo suficiente para atender os pedidos, será mostrado um tela com informando os itens com estoque insuficiente para atender os pedidos e solicitando ao usuário se irá forçar o faturamento ou abortar.

Configuração

Caminho da Tela: Elementos Fundamentais > Configurações Gerais > Parâmetros empresa>

Vendas > Vendas Aba [ Documentos ], marcar a opção [ Consistir Saldo Estoque Faturamento Direto Pedido ]

![](images/ParamEmpresaConsisteSaldoFaturaDiretoPedido.png)

Utilização

Caminho da Tela: Vendas > Faturamento > Gerar Faturamento Direto Pedido

No momento que selecionar a opção [ Gerar Nota Fiscal ], será feito uma verificação se existe saldo físico para atender os pedidos selecionados, caso não exista, apresentará uma tela com saldo de produtos, usuário terá duas opções:

![](images/GerarFatDiretoPedidoConsisteSaldo.png)

|  |  |
| --- | --- |
| Abortar Faturamento | Será abortado a emissão de nota de todos os pedidos selecionados |
| Forçar Faturamento | Será emitido as notas fiscais mesmo sem estoque Físico  Caso o Parâmetro no cadastro da Empresa [ Elementos Fundamentais > Estrutura Interna > Empresa ] aba [ Geral Atributos ] estiver marcada a opção [ Consiste Faturamento Negativo ] , a ação de Forçar faturamento não funcionará. |
