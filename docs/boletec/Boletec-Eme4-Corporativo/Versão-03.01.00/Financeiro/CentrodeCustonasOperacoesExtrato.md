# Centro de Custo nas Operações Extrato Bancário por Filial

![](lib/NewItem2637.png)

Centro de Custo nas Operações Extrato Bancário por Filial

Criado opção de duplicar as operações do extrato bancário, permitindo cadastrar por filiais diferentes. Destá forma podendo alterar conta financeirá ou centro de custo diferente para cada filial. Campo é opcional. No momento de ser efetuado o lançamento, se não possuir registro para a filial, sistema irá assumir a configuração que não possuir filial cadastrada.

Configurações

Caminho da tela : Elementos Fundamentais > Financeiro > Operações Extrato Bancário

Poderá ser cadastrado um registro para cada filial por [ Tipo Operações ]

![](images/OpeExtratoBancario1.png)

Utilização

Caminho da Tela: Financeiro > tesouraria > Registrar lançamentos Extrato bancário

No momento de efetuar o lançamento manual no extrato bancário, selecionar no campo [ Código Operação Extrato Bancário ], registro referente a filial desejada

![](images/lancExtratoBancario.png)

Caminho da Tela: Financeiro > Operações Bancárias > Conciliação Bancária > Processar Conciliação

Ao processar a conciliação bancária, na opção [ Ações > Incluir Tesouraria ], no exemplo abaixo, será incluído um registro de débito, no valor de R$ 10,00 na conta financeirá de código 171 e centro de custo de código 112

![](images/ProcConciliacaoBancaria.png)

Caminho da Tela: Financeiro > Tesouraria > Lançamento de Débito

Documento lançado na tesouraria

![](images/NewItem2548.png)
