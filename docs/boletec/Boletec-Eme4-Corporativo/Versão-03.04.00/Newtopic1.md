# Melhorias

![](lib/NewItem2637.png)

Melhorias Feitas

Consultar Títulos

Incluído um campo informando que para efetuar a listagem de títulos,é necessário fazer filtro de alguma coluna da tela.

Caminho da Tela: Financeiro>Receitas>Consultar Títulos

![](images/ConsTitCRELabelFiltro.png)

Tarefas Agendadas

Caminho da Tela: Central de Informações >Agendar Tarefas

Incluído a opção de marcar se a tarefa será executado com privilégios Baixos ou altos

![](images/PrevilegiosTarefas.png)

Incluído a opção de Iniciar em, ou seja, no caso de existir mais de um local a instalação do sistema, de onde deve iniciar a execução.

![](images/TarefaAgendadaIniciarEm.png)

Cancelamento de Parcelamento CRE/CPA

Incluído a opção para montagem do Histórico

Caminho da Tela: Elementos Fundamentais >Tipos de Documentos>Operações Tesouraria>Cancelamento CRE

                    Elementos Fundamentais >Tipos de Documentos>Operações Tesouraria>Cancelamento CPA

![](images/TpDoctoCanceCPAMonHistorico.png)

Com está configuração, no momento de incluir a parcela, o histórico será criado de forma automática.

Caminho da Tela: Financeiro>Tesouraria>Registrar Cancelamento CRE

                    Financeiro>Tesouraria>Registrar Cancelamento CPA

![](images/DoctoCanceCPAHistorico.png)

Cadastro de Cidades

O campo código foi renomeado para [ Código IBGE ] e agora é obrigatório o preenchimento

Caminho da Tela: Elementos Fundamentais>Relacionamentos>Localizações >Cidades

![](images/mensagemCodigoIbge.png)

Nota Transferência baixa Pedido de Remessa

implementado a integração  que faz a baixa do pedido de remessa ao ser carregado em uma nota de transferência entre filiais.

Caminho da Tela: Estoque > Transferência entre filiais > Registrar Saída Transferência Filial

Inativação de contas Financeirás

Quando a conta financeirá possui vinculo com plano de contas, o sistema não permite fazer inativar antes da exclusão do vínculo. Criado uma rotina para que no momento da inativação, o sistema questione o usuário deseja excluir o vinculo.

Caminho da Tela: Elementos Fundamentais > Estrutura Interna > Planos de Classificação > Contas Financeirás

![](images/ContaFinanceiraInativar.png)

Estorno de Pagamentos e Recebimentos

Foi criado um bloqueio no estorno de pagamento e recebimentos, onde a conta tesouraria foi informada no cabeçalho do pagamento/Recebimento, no momento do estorno, não será permitido estornar em conta diferente.

No momento de incluir a parcela a ser estornada, será apresentado a mensagem abaixo

![](images/EstornoContaTesouraria.png)

Bloqueio Parâmetro Tributação Duplicada no Cliente

Caminho da Tela: Elementos Fundamentais > Relacionamentos > Clientes

Foi criada um consistência que não permite ser cadastrada mais de uma tributação cliente para a mesma data de início vigência

![](images/ParatribClienteDuplicada.png)
