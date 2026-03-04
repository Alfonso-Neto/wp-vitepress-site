# Integração SGU

![](lib/NewItem2637.png)

1408

Importação de Despesas Fiscais sem valor do SGU para o M3

Objetivo: Fazer importação de despesas fiscais do SGU onde o valor do documento seja zerado, porém existe valor de imposto retidos a serem gerados despesa publica para pagamento.

Configurações

Configuração Tipo de Documento:

Caminho da Tela: Elementos Fundamentais > Tipos de Documento > Despesas > Fornecedores > Documentos Fiscais

1. Tipo de documento deve conter apenas as partes Documento: Geral, Tributação, Impostos Retidos. ![](images/Ticket1408TPDoctoPartes.png)

2. Na Parte “Tributação” deve estár configurada o campo CFOP   ![](images/Ticket1408TPDoctoParteTributacaoCfpo.png)

3. Na Integração documento deve estár configurada a integração com Despesa  ![](images/Ticket1408TPDoctoIntegracaoDespesa.png)

Configuração do Tipo de Operação

Caminho da Tela: Integração Externa > Integração Padrão > Tipos de Operação

1. Incluir um registro:

1. Código: 7

2. Descrição: “Despesas sem valor “

3. Tipo de Movimentação: Documento de Despesa Fiscal

4. Tipo de Documento: Selecionar o tipo de documento criado no passo 1 deste manual

5. Digitação Padrão: Escolher opção desejada.

2. 2.        Confirmar o registro

![](images/Ticket1408CadTipoOpercao.png)

Utilização do recurso:

Caminho da Tela: Integração Externa > Integração Banco de dados SGU > Importação Banco de dados SGU

1. Tipo de Registros a Importar: 5 – Despesas

2. Tipo de Despesa: 2 – Pagamento Prestádor

3. Qtde. de Registros a importar: Fica critério do usuário

![](images/Ticket1408ImportacaoSGU.png)
