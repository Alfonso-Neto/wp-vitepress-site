# Simulação Preço de Vendas

![](lib/NewItem2637.png)

Simulador de Preço de Venda

O simulador de preço de venda foi remodelado, com novos recursos, neste documento será mostrado desde a configuração até a utilização.

Configurações Necessárias

Primeirámente , é necessário configurar os índices de formação de preço de venda, pode ser feito pela tela [Vendas >Administração de Preços>Formação Preços>Configurar Indices Formação Preço por Lista,](../../Versão-02.04.02/Comercial/ConfigurarIndicesFormacaoPreco.md)ou pela tela Vendas >Administração de Preços>Formação Preços>Configurar Parâmetros Formação Preço

![](images/IndicegrupoFormaoPreco.png)

Foi alterado o parâmetro [ Não Calcula PIS IPI e COFINS ] dos Índices Grupos Produtos para um combox, tendo a possibilidade de configurar separadamente a aplicação dos impostos no Custo ou Preço de Venda.

![](images/11nota.jpg)No Tipo Preço Formação, foi adicionado uma nova opção [ Custo de Produção ], que será a soma dos custos da composição  + soma do custos do serviço composição, cadastrado no produto

![](images/MaterProdProdCompProdCompServ.png)

Utilização

Caminho da Tela: Vendas > Administração de Preços > Formação de Preços > Simular Preços de Venda

Através da simulação de preço de venda, poderá ser manipulados alguns índices que compõem o preço de venda, para assim chegar ao preço ideal de venda

Para fazer a simulação do preço de venda, é necessário informar a filial, depois fazer o filtro do produto que se deseja fazer a simulação de preço, acionando o botão  [ Simular Preço Produto ].

![](images/SimuladorPrecoVenda.png)

Nestá tela é possível analisar os valores que compõe o preço do produto, e ainda manipular os valores.

Através de Guias, é mostrado todos os itens tabela.

![](images/11nota.jpg) O preço de venda será mostrado em apenas 2 casas decimais, porém no momento de atualizar o preço, será gravado com a quantidade de casas decimais da lista de preço que está sendo atualizada. Caso a Lista de preço não possua configurações de casas decimais, o padrão será gravado com 2 casas.

![](images/SimulaPrecoVenda.png)

Abaixo a funcionalidade de cada botão

Atualizar Lista (Todos) : Executa a atualização para todos os itens tabelas da simulação;

Salvar e Fechar : Salva a simulação efetuada para posterior consulta;

Atualizar Preço Lista / Ind. Grp. Prod. [F5] : Executa a atualização do item tabela da simulação posicionada e também os Índices Grupos Produtos do item tabela da simulação. Os campos atualizados são % Créd. ICMS, % ICMS Interno, % Frete Compra, % Frete Venda, % Fin. Venda, % CSSL, % INSS, % IR, % Comissão, % MVA ICMS-ST, % Margem Lucro e Custo Reposição (com o custo bruto de custo da simulação);

|  |  |  |
| --- | --- | --- |
| Origem dos Campos da Simulação | | |
| Campos | | Especificação |
| Custo Bruto (Compras) | | De acordo com Tipo Preço Formação (Ind. Grupo Prod.) |
| IPI  (Compras) \*¹ | | Tributação Prod./Classif. TIPI/Trib. Classif. TIPI dependendo da config. (Saída) |
| ICMS (Compras) | | % Crédito ICMS (Ind. Grupo Prod.) |
| PIS/COFINS (Compras) \*¹ | | Tributação Prod./Classif. TIPI/Trib. Classif. TIPI dependendo da config. (Saída) |
| ST (Compras) \*² | | % MVA ICMS-ST (Ind. Grupo Prod.) |
| Despesas (Compras) | | Somente informado manualmente |
| Frete (Compras) | | % Frete Compra (Ind. Grupo Prod.) |
| Custo Total (Compras) | | Calculado |
| Financeiro (Vendas) | | % Financeito Venda (Ind. Grupo Prod.) |
| Frete (Vendas) | | % Frete Venda (Ind. Grupo Prod.) |
| Comissão (Vendas) | | % Comissão (Ind. Grupo Prod.) |
| Lucro (Vendas) |  | % Margem Lucro (Ind. Grupo Prod.) |
| IPI (Vendas) \*¹ | | Tributação Prod./Classif. TIPI/Trib. Classif. TIPI dependendo da config. (Saída) |
| ICMS (Vendas) \*³ | | Trib. UF ICMS com redução |
| PIS/COFINS (Vendas) \*¹ | | Tributação Prod./Classif. TIPI/Trib. Classif. TIPI dependendo da config. (Saída) |
| IR (Vendas) | | % Imposto Renda  (Ind. Grupo Prod.) |
| CSL (Vendas) | | % CSSL (Ind. Grupo Prod.) |
| INSS (Vendas) | | % INSS (Ind. Grupo Prod.) |

|  |
| --- |
| \* 1 - Dependendo da config. do parâmetro "Não Calcular PIS IPI e COFINS" (Ind. Grupo Prod.) os campos estárão zerados; |
| \* 2 - Caso preenchido zera o % ICMS (Vendas) |
| \* 3 - De acordo com UF informada (do Cliente no Documento e caso contrário da Empresa) - Trib. UF ICMS com redução - Caso esteja zerado utiliza-se o % ICMS Interno (Ind. Grupo Prod.) |

Configurações Adicionais

Caminho da Tela: Elementos Fundamentais >Configurações Gerais>Parâmetros do Usuário

Nos parâmetros por Usuário, tem a possibilidades de habilitar a aba Últimas Compras, alterar custos de entrada e lista de preço e permissões de efetuar a simulação em documentos de vendas.

![](images/ParamUsuarioSimulacaoPreVenda.png)

Com o parâmetro [ Mostrar Últimas Compras na Simulação de Venda ] marcado, na simulação serão mostrados os dados da última compra com possibilidade de Atualizar Custo Reposição. Este botão atualiza o Custo Reposição, % IPI, % PIS/COFINS, % Créd. ICMS, % MVA ICMS-ST e % Frete Compra do Índice Grupos Produtos do item tabela da simulação e implica os mesmos valores aos custos da simulação (Compras)

Os parâmetros [ Permite Simular Preço Cotação Venda ], [ Permite Simular Preço Pedido  Venda ] e [ Permite Simular Preço Nota Venda ] habilita a opção de abrir a simulação no browser dos itens de Pedido de venda, Cotação e NF Vendas através de ação de botão ou atalho Ctrl + S.

![](images/SimulaPrecoVendaPedido.png)
