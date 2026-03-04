---
title: EME4 – Integração Externa – Integração SEED
date: '2020-06-04'
description: Integração EME4 e SEED.
categories:
- EME4
- Integração Externa
tags:
- Integrações
- Produção
- Seed
slug: integracao-externa-integracao-seed
featured_image: ''
---

Integração **EME4** e **SEED.**

![](/images/2020/05/Logo_EME4.png)    ![](/images/2020/05/Logo_Seed.png)

A integração EME4 e SEED contempla **três movimentações principais**:

- Transferência de estoque/saída do almoxarifado.
- Entrada de produção e;
- Estorno da entrada de produção.

Estas movimentações geram documentos no EME4 que, por sua vez, estão relacionadas a **duas tarefas agendada**s:

1. Comunicação do EME4 com o SEED através de APIs: tarefa agendada que consulta dados do SEED incluindo-os em tabelas “tanquinho” no EME4;
2. Processo de integração que irá gerar as movimentações/documentos no EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_Fluxo1-1024x533.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_Fluxo2-1024x635.png)

# **Agendar Tarefa**

Relatórios e Indicadores > Agendar Tarefas

![](/images/2020/06/Seed_AgendarTarefas_1a.png)

Na tela [ ***Tarefas Agendadas***] é possível visualizar quatro tarefas que fazem a comunicação com as APIs no SEED e são pertencentes à família [***IntegraControleProducaoSEED*** ].

Tarefas de **ordens de produção**:

    1. Comunicação API SEED – Ordens de Produção
    2. Integrar SEED x EME4 – Ordens de Produção

Tarefas de **requisições de compras:**

   3. Comunicação API SEED – Requisições de Compra
   4. Integrar SEED x EME4 – Requisições de Compra

**Aba Parâmetros**

![](/images/2020/06/Seed_AgendarTarefas_2a.png)

![](/images/2020/06/Seed_TarefasAgendadas.png)

| O método [ ***Comunicação API’s SEED + Integração/Importação Produção SEED x EME4*** ] unifica os dois métodos anteriores, isto é, efetua a comunicação com o SEED (gravando dados nas tabelas temporárias do EME4) e, em seguida, realiza efetivamente a integração das informações no EME4.

O processo é executado do início ao fim independente da ocorrência de erros (que são registrados em ***Logs Integração SEED x EME4)*** ou não.

Na tarefa agendada é possível selecionar o [ ***Tipo Execução***], ou seja, configurar que a execução da comunicação com as APIs SEED levará em conta [***Requisição de Compras***], [***Ordens de Produção***], [***Ambos***] ou [***Ficha Materiais*** ].

| **Ambos** = Requisição de Compras + Ordens de Produção.

Além disso, pode-se também informar [ ***Qdade Dias Movimentação***] e [***Qdade Dias Modificação Movimentação*** ], isto é, considerando a data atual, quantos dias devem ser retrocedidos e, portanto, quais movimentações e alterações de movimentações devem ser trazidas do SEED para a tabela “tanquinho” do EME4.

Exemplo: se data atual = 15/05/2020 e quantidade de dias de movimentação = 2, serão consideradas as movimentações/alterações de movimentações dos dias 13 e 14/05/2020.

| Caso os campos [ ***Qdade Dias Movimentação***] e [***Qdade Dias Modificação Movimentação*** ] estejam com “0” (zero) a tarefa agendada considerará a configuração padrão do SEED constante em Integração Exterma > Integração SEED > Configurar Integrações SEED.

**Exemplo Tarefa Agendada – IntegraSEED_FinalMes_Ajustes**

Esta tarefa agendada executa a integração/comunicação com o SEED dos últimos 30 dias a fim de buscar possíveis registros ainda não presentes no ERP EME4. Informe [ ***Em caso de falha***] e repita a tarefa em [***Nome***] e [***Próxima Tarefa*** ] para que, em caso de falha, esta seja efetivamente realizada a cada dia 30 do mês.

| A tarefa agendada **IntegraSEED_FinalMes_Ajustes** é útil caso não haja registro de estorno de um apontamento para uma OP, gerando erro de finalização da integração da OP e, portanto, quantidades produzidas divergentes.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_AgendarTarefas_3.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_AgendarTarefas_4.png)

# **Views Exportação SEED**

Lista as *views* utilizadas na exportação de dados do EME4 para o SEED.

| Nesta tela é possível, também, [ ***Publicar Views Padrão***]. Recomenda-se** fazer backup das views** antes de confirmar esta operação, pois as views alteradas manualmente (alterações efetuadas) serão sobrescritas/perdidas.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed4-1024x451.png)

**CONTACT***Select* em identificações (MTMG_IDENT) dos papéis cliente e fornecedor que estejam ativos.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_View_Contact.png)

**STORAGE***Select* em almoxarifados (M3_ALMOX) ativos.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_View_Storage.png)

**MATERIAL** *Select* em produtos (M3_PROD) que contenham papel produção e/ou composição com unidade padrão do papel.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_View_Material.png)

**MATERIALGROUP***Select* em grupos de produtos (M3_FAMGRUPO) que contenham papel produção e/ou composição com unidade.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_View_MaterialGroup.png)

**SALESORDER** *Select* em pedidos de vendas em aberto ou parciais e confirmados.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_ViewSalesOrder.png)

**PURCHASEORDER***Select* em ordens de compras em aberto ou parciais e confirmadas.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_View_PurchaseOrder.png)

**MATERIALSTOCK***Select* em saldo produto por produto, almoxarifado e lote.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_View_MaterialStock-e1591281075181.png)

# **Configurar Integrações SEED**

Integração Externa > Integração SEED > Configurar Integrações SEED

Na tela [ ***Configurar Integrações SEED*** ] são feitas todas as configurações para que seja possível efetuar a integração das requisições de compras e ordens de produção do SEED com o EME4.

![](/images/2020/06/Seed1_b-1.png)

## **Endpoints/URLs**

As informações do SEED são acessadas através dos seguintes endpoints/URLs:

Verde – endpoints de produção atuais;

Azul – endpoints de produção anteriores.

|  |  |
| --- | --- |
| URL API Ordens de Produção Completa | http://dominio_aplicacao/Api-v2/EME4/PlannedOrders?dateFilter=[DATETIME]&status=3,4,7 |
| URL API Ordens de Produção Completa (por OP) | http://dominio_aplicacao/Api-v2/EME4/PlannedOrder?plannedOrderID=[PLANNEDORDERID] |
| URL API Requisições Compra | http://dominio_aplicacao/Api-v2/EME4/GetPurchaseRequestsWithPO?dateFilter=[DATETIME]&useCache=true |
| URL API Ficha Técnica | http://dominio_aplicacao/Api-v2/Material?id=[MATERIALID] |

|  |  |
| --- | --- |
| URL API Ordens de Produção (Modificação) | http://dominio_aplicacao/Api-v2/PlannedOrder?statusID=3,4,6,7&numberOfDaysLastModifiedDate=[NUMBEROFDAYSLASTMODIFIEDDATE] |
| URL API Ordens de Produção (Liberação) | http://dominio_aplicacao/Api-v2/PlannedOrder?statusID=3,4,7&ReleasedDate=[RELEASEDDATE] |
| URL API Sequenciamento OP | http://dominio_aplicacao/Api-v2/Schedule?plannedOrderID=[PLANNEDORDERID] |
| URL API Mov. Estoque (Sobra) | http://dominio_aplicacao/Api-v2/StockMovement/Leftover?dateTime=[DATETIME] |
| URL API Estoque (Perda) | http://dominio_aplicacao/Api-v2/StockMovement/Loss?dateTime=[DATETIME] |
| URL API Eventos de Produção | http://dominio_aplicacao/Api-v2/Production/EventsAfterDate?date=[DATE] |

Os endpoints API Ordens de Produção (Abertura), (Modificação) e (Liberação) são responsáveis por formar o **cabeçalho da OP**.

O endpoin API Ficha Técnica é responsável por manter atualizada a **engenharia do produto** e, na prática, acaba sendo menos utilizada se comparada às URLs de Produção e Requisições de Compra.

|  |
| --- |
| **IMPORTANTE** Caso a empresa já utilizava a Integração SEED e tenha sido feita a sua atualização, ao excluir [***URL API Ordens de Produção Completa***) ] e [***URL API Ordens de Produção Completa (por OP)***], [***Confirmar***] e retornar à tela [***Configuração Integração SEED***], o sistema assume a configuração anterior, isto é, onde o processo de integração da produção EME4/SEED é realizado através de 7 endpoints.    Por sua vez, ao incluir [***URL API Ordens de Produção Completa***) ] e [***URL API Ordens de Produção Completa (por OP)***], [***Confirmar***] e retornar à tela [***Configuração Integração SEED***], o sistema assume a configuração atual e, desta forma, o processo de integração da produção EME4/SEED utilizará apenas estes 2 endpoints.    Em termos práticos, os 2 endpoints de produção atuais cumprem o papel dos 7 endpoints de produção anteriores, mas com** significativa melhora de performance** devido, as integrações serem feitas imediatamente após cada chamada (incluindo a geração de logs de erros caso estes ocorram) e a diminuição no consumo de endpoints/requisições ao SEED. |

|  |
| --- |
| **URL API Ordens de Produção Completa** O endpoint atual de Ordens de Produção Completa utiliza o parâmetro **dateFiltrer =[DATETIME]** e considera as alterações nas ordens de produção posteriores a última data/hora (conforme consta em** Logs Comunicação APIs SEED **).** URL API Ordens de Produção Completa (por OP)**O endpoint atual de Ordens de produção Completa (por OP) utiliza o parâmetro** plannedOrderID=[PLANNEDORDERID]** e considera todas as informações de uma ordem de produção específica (e não apenas as alterações).**URL API Requisições Compra**    O endpoint anterior de Requisições Compra não utiliza cache:  http://industriaceni.seedaps.com/Api-v2/EME4/GetPurchaseRequestsWithPO**/1,2,3,4,5?dataTime=[DATETIME].**Já o endpoint atual de Requisições Compra utiliza cache do servidor do SEED:  http://industriaceni.seedaps.com/Api-v2/EME4/GetPurchaseRequestsWithPO **?dateFilter=[DATETIME]&useCache=true** A utilização desse cache permite que sejam consideradas as requisições de compras a partir da última data/hora de requisição integrada com sucesso    A última data/hora e o número da OP dos endpoints de produção e a última data/hora do endpoint de requisição de compra constam em **Logs Comunicação APIs SEED** (ao informar [ ***Nro. OP***], [***Dias Movto***] e [***Comunicar com SEED***].    | Ao ser  executado pela primeira vez, os endpoints de produção e de requisições de compras não terão uma última data/hora a ser utilizada como parâmetro e, portanto, considerarão** todas as ordens de produção do SEED comtrinta dias anteriores à data atual**. |

|  |
| --- |
| **PARÂMETRO SEED_OLD_ENDPOINT** Caso haja a **necessidade de retornar do processo de integração atual para o anterior**, basta criar um atalho do EME4.exe, adicionar o parâmetro /**SEED_OLD_ENDPOINT** e executar o EME4 através deste atalho. |

## **Tags**

Ao final de cada URL existe uma tag pré-definida entre colchetes: DATETIME, NUMBEROFDAYSISSUEDATE, RELEASEDDATE, entre outras.

Estas tags são “variáveis” e, portanto, possuem valores diferentes a cada execução da tarefa agendada/comunicação com o SEED sendo preenchidas pelo próprio sistema.

## **Domínio**

As URLs não precisam ser digitadas manualmente podendo-se clicar em [ ***Ações***], [***Publicar URL APIs SEED*** ].

É importante lembrar, no entanto, que após executar a publicação, o **dominio_aplicacao** de todas as URLs deve ser alterado conforme o cliente.

Exemplo:

http://dominio_aplicacao/Api-v2/PurchaseRequests/GetWithPO/1,2,3,4,5?dateTime=[DATETIME]

http://industriaceni.seedaps.com/Api-v2/PurchaseRequests/GetWithPO/1,2,3,4,5?dateTime=2020-05-20

**| 1. Ambiente de Teste/Homologação x Produção**
O domínio da aplicação do cliente deve ser configurado conforme o ambiente que se deseja acessar. Sendo assim, esses domínios serão diferenciados para teste/homologação e produção.

Exemplos:

http://**industriaceni.homologacao.seedaps.com**/Api-v2/PurchaseRequests/GetWithPO/1,2,3,4,5?dateTime=2020-05-20

http://**industriaceni.producao.seedaps.com**/Api-v2/PurchaseRequests/GetWithPO/1,2,3,4,5?dateTime=2020-05-20

**| 2. Cópia da base Produção para Teste/Homologação**
Quando a base de produção for copiada para o ambiente de teste/homologação. Neste caso, após copiá-la – e conforme se queira buscar os dados na produção ou teste/homologação – deve-se **fazer o ajuste do dominio_aplicacao**.

## **Tipos de Documento**

Após informar o domínio da aplicação nas URLs, deve-se selecionar os tipos de documentos a serem utilizados nas transferências de estoque/saídas de almoxarifado, entrada da produção e estorno de entrada da produção: [ ***Tipo Docto Transf. Saída***], [***Tipo Docto Entrada Produção***] e [***Tipo Docto Estorno Produção*** ].

**Aba Correlações Almox./Func. X Recursos SEED**

Na grid [ ***Correlações Almox./Func. X Recursos SEED*** ] são listados os recursos que serão consumidos pela ordem de produção.

Para que a ordem de produção gere as movimentações de estoque nos locais corretos é necessário correlacionar previamente o recurso ao almoxarifado. 

Ao manter o recurso em vermelho, isto é, sem um almoxarifado correlacionado tem-se duas situações:

1. a movimentação de estoque/transferência interna assumirá o almoxarifado padrão, isto é, padrão do papel composição;
2. o recurso não gerará movimentação de estoque, pois refere-se a mão-de-obra, máquina, entre outros.

| As correlações dispõem de **parâmetro para não movimentar estoque**, ou seja, caso configurado, não serão efetuadas as gerações de movimentações de estoque/transferências internas.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed1a.png)

**Aba Correlações Status SEED**

Na grid [ ***Correlações Status SEED*** ] são listados os status utilizados pelo SEED e seus correspondentes no EME4.

Exemplo:

O [ ***ID Status***] = -1 no SEED refere-se ao status Requisitada/REQUESTED no EME4, [***ID Status*** ] = 0 no SEED refere-se ao status Não planejada/NOTCOMMITED no EME4, e assim por diante.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed3.png)

| Estes status são utilizados na tabela **SEED_PRODUCTIONEVENTS **, campo [***STATUSID*** ].

# **Tabelas EME4**

As informações obtidas no SEED são inseridas nas seguintes tabelas do EME4: 

- **SEED_PURCHASEREQUESTS** (requisições de compras);
- **SEED_PLANNEDORDERS** (cabeçalho);
- **SEED_PRODUCTIONEVENTS** (eventos);
- **SEED_MATERIALSBOM** (materiais);
- **SEED_STOCKMOVEMENTS** (perdas e sobras);
- **SEED_INTEGRATING** (controle de execução).

### **SEED_PURCHASEREQUESTS**

SELECT * FROM SEED_PURCHASEREQUESTS WHERE PLANNEDORDERID = ‘*18618*‘

Na tabela **SEED_PURCHASEREQUESTS** são listadas as informações referentes as requisições de compras.

Campos: PURCHASEREQUESTS (número da requisição de compra), MATERIALID (número do material), QUANTITY (quantidade), INTEGRATEDAT (data da integração da OP), entre outros.

**| INTEGRATEDAT = NULL** significa que a requisição de compra ainda não foi executada/consumida pela tarefa agendada Integrar Produção SEED x EME4.

### **SEED_PLANNEDORDERS**

SELECT * FROM SEED_PLANNEDORDERS

A tabela **SEED_PLANNEDORDERS** é preenchida pela URL API Ordens de Produção (Abertura), URL API Ordens de Produção (Modificação) e URL API Ordens de Produção (Liberação) e nela são listadas as **informações do cabeçalho** da ordem de produção.

Campos:  PLANNEDORDERID (número da OP), MATERIALID/MATERIALNAME (código/nome do material), QUANTITY (quantidade),  YIELDED (quantidade produzida), STATUSID (status da OP -1 – Requisitada, 0 – Não planejada, 1 e 2 – Planejada, 3 – Liberada, 4 – Em Produção, 5 – Interrompida, 6 – Cancelada, 7 – Finalizada e 8 – Parada), entre outros.

| **SEED_PLANNEDORDERS** é utilizada para **transferências de materiais/estoque**.

### **SEED_PRODUCTIONEVENTS**

SELECT * FROM SEED_PRODUCTIONEVENTS WHERE PLANNEDORDERID = ‘*18618*‘

Na tabela **SEED_PRODUCTIONEVENTS** são listados os **eventos** da ordem de produção (transferências de componentes, apontamentos, movimentações de estoque, cancelamentos, finalizações, entre outros).

Campos: PLANNEDORDERID (número da OP), PLANNEDORDERPRODUCTIONID (número do evento), STATUSID (status do evento),

| O campo [ ***STATUSID***] pode ser facilmente consultado em Integração Externa > Integração SEED > Configurar Integrações SEED, aba [***Correlações Status SEED*** ]. Na grid tem-se os status utilizados pelo SEED e seus correspondentes no EME4.  Ex.: STATUSID = -1 no SEED refere-se a situação Requisitada no EME4, STATUSID = 0 = Não planejada, STATUSID = 1 = Planejada, e assim por diante.

SEED_PRODUCTIONEVENTS com STATUSID = 4 é utilizada para **entrada de produção/estorno de entrada de produção**;

SEED_PRODUCTIONEVENTS com STATUSID = 7 é utilizada para **finalização da OP**

| A **finalização de uma OP** envolve inúmeras verificações, tais como, entrada do material/componente/matéria-prima processado (se na tabela SEED_MATERIALSBOM, campo [***QUANTITY*** ] = valor negativo), movimentação/acerto de pequenos valores/resquícios de matéria-prima em decorrência dos cálculos da produção serem feitos de maneira proporcional, entre outras.  

É importante ressaltar que todo apontamento no SEED é listado na tabela SEED_PRODUCTIONEVENTS que, após a integração, é importado para o EME4 como uma **Entrada de Produção **. Caso, logo após a integração, o usuário acessar o SEED e reverter esta Entrada da Produção, um novo registro com o ID da entrada de produção origem que foi revertida será incluído na tabela SEED_PRODUCTIONEVENTS. Assim, ao comunicar com o EME4, será incluído um** Estorno de Entrada da Produção **baseado nesse registro, alterando então o status da entrada de produção no EME4 para** ISREVERTED**.

### **SEED_MATERIALSBOM**

SELECT * FROM SEED_MATERIALSBOM WHERE PLANNEDORDERID = ‘*18618*‘

Na tabela **SEED_MATERIALSBOM** são listados os **materiais/componentes/matérias-primas** da ordem de produção.

Campos: PLANNEDORDERID (número da OP), COMPONENTMATERIALID (código do material), QUANTITY (quantidade), entre outros.

| A tabela **SEED_MATERIALSBOM** não possui o campo [***INTEGRATEDAT***] porque a alteração de materiais atualizará o campo [***LASTMODIFIEDDATE*** ] da tabela SEED_PLANNEDORDERS. Uma vez este campo estando preenchido com dia/mês/ano hh:mm:ss, o sistema executará/consumirá o novo material/componente/matéria-prima da referida OP.

| O campo [ ***QUANTITY***] =**valor negativo** refere-se a material/componente/matéria-prima processada que foi gerada ao final do processo de produção. Esta “sobra” de material ou material semiacabado não será consumido e gerará, portanto, uma entrada no estoque.

| **SEED_MATERIALSBOM** é utilizada para **transferências de materiais/estoque**.

### **SEED_STOCKMOVEMENTS**

SELECT * FROM SEED_STOCKMOVEMENTS WHERE PLANNEDORDERID = ‘*18618*‘

Na tabela **SEED_STOCKMOVEMENTS** são listadas as **sobras/pedras de materiais** da ordem de produção. Ex.: em um OP com  MOVEMENTTYPESTRING = Leftover (Sobra) e QUANTITY = 20 é realizada a integração no EME4 (entrada na produção, baixa da matéria-prima e transferência de estoque).

Campos: PLANNEDORDERID (número da OP), MOVEMENTTYPESTRING (Leftover/Loss, Sobra/Perda), MATERIALID (número do material), QUANTITY (quantidade), entre outros.

| **SEED_STOCKMOVEMENTS** é utilizada para **transferências de materiais/estoque (sobras/perdas geradas pela Produção/SEED).**

### **SEED_INTEGRATING**

SELECT * FROM SEED_MATERIALSBOM WHERE PLANNEDORDERID = ‘*18618*‘

Na tabela **SEED_INTEGRATING** não é atualizada diretamente por nenhuma tarefa agendada e seu objetivo é mostrar se a ordem de produção está sendo executada/em consumo (ou não) e, a partir daí,**evitar que os registros das OPs sejam consumidos em paralelo**, ou seja, que registros sejam utilizados por mais de um processo ao mesmo tempo.

Campos: ID (número da OP), ININTEGRATING (True/False) e STARTEDDAT/ENDEDAT (dd/mm/aa hh:mm:ss).

Quando ININTEGRATING = T, o campo ENDEDDAT é NULL, isto porque como a ordem de produção está em execução não há ainda data/hora de término.

Ao executar uma tarefa agendada é verificado se ININTEGRATING = T (OP em execução) e/ou STARTEDAT – ENDEDAT > 15 minutos (OP iniciou a execução, mas esta não foi finalizada com êxito). 

| Todas as tabelas possuem o campo [ ***INTEGRATEDAT*** ] que é preenchido com a data da integração (dia/mês/ano hh:mm:ss). O campo preenchido indica que o item foi executado/consumido e, uma vez que a OP passe por alguma alteração e executada novamente a tarefa agendada, este campo é automaticamente zerado indicando que o item precisa ser novamente executado/consumido pelo EME4.

Uma vez que as tabelas tanquinho estejam preenchidas é possível, então, realizar a **integração do processo por completo**, isto é, ler os dados da tabela de Requisições de Compras e efetivamente gerar uma requisição de compra no EME4, e assim por diante.

# **Painel Conferência Lançamentos**

Integração Externa > Integração SEED > Painel Conferência Lançamentos

Na tela [ ***Painel Conferência Lançamentos***] é possível consultar/conferir as ordens de produção do SEED. Para tanto, basta informar [***Data Inicial***] e [***Data Final***] e clicar em [***Consultar*** ].

| Dependendo do **volume de lançamentos** é esperado que este processo de consulta leve alguns segundos para retornar as informações em tela.

No exemplo, abaixo, tem-se os lançamentos do dia 06/05/2020 retornando referente a OP 21674 e os materiais/componentes 0892.0004, 0803.0004 e 0801.0032.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_13-1024x281.png)

A coluna [ ***Registros Pendentes*** ] indica se as informações foram integradas ou não, ou seja, informa se todos os registros das tabelas tanquinhos da ordem de produção já geraram as movimentações/documentos no ERP.

Na tela [ ***Logs Integração SEED x EME4***  ] é possível verificar as informações completas do processo de integração da OP 21674 no dia 01/06/2020: 

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_14.png)

A opção [ ***Limpar Integração Produção*** ] permite reverter a integração efetuada. Neste processo, os documentos vinculados à OP são excluídos em ordem contrário de quando foram incluídos no EME4 (conforme o campo ID da tabela M3_DOCTO). Além disso, o campo INTEGRATEDAT é zerado indicando que a ordem de produção não foi executada/consumida e, portanto, a integração do SEED com o EME4 não foi realizada.

Exemplo: considerando 1) liberação da OP (transferência interna), 2) apontamento (entrada de produção), 3) lançamento da sobra (ajuste no último apontamento e transferência de retorno no estoque) e 4) finalização (entrada de produção dos materiais processados), a exclusão será feita na ordem 4, 3, 2 e 1.

| A reversão da integração é feita 100%, isto é, todos os documentos referentes a OP são excluídos e, **caso ocorra algum erro durante o processo de reversão**, todos os documentos são mantidos.

# **Logs Comunicação APIs SEED**

Integração Externa > Integração SEED > Logs Comunicação APIs SEED

Durante a execução das tarefas agendadas podem ocorrer erros, por exemplo, de comunicação com o servidor do SEED, instabilidade na conexão com a Internet, token não identificado, entre outros. Estes erros são listados em vermelho na grid da tela [ ***Logs Comunicação APIs SEED*** ].

Ao clicar em [ ***Ações*** ] tem-se as seguintes opções:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed5a-1024x268.png)

**Efetuar Chamada APIs SEED **: agiliza a execução de todas as tarefas agendadas, isto é, das URLs constantes na tela [***Configurar Integrações SEED***]. Assim, não é preciso acessar [***Central de Informações > Agendar Tarefas***], selecionar cada uma das tarefas agendadas e clicar em [***Executar tarefa*** ];

Para filtrar as informações é possível informar [ ***Nro. OP***] (número da Ordem de Produção) e [***Dias Movto***] (número de dias das movimentações anteriores ao dia atual) e clicar em [***Comunicar com SEED*** ].

| A **ausência de informações no filtro** torna a comunicação com o SEED e o retorno de informações mais abrangente, volumoso e, consequentemente, mais demorado.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed5b-1024x268.png)

**Publicar Método Agendado**: publica os métodos disponibilizando-os nas tarefas agendadas;

**Publicar Tabelas Tanquinho**: publica as tabelas SEED_PLANNEDORDERS, SEED_MATERIALSBOM, SEED_INIEGRATING, SEED_PRODUCTIONEVENTS, SEED_STOCKMOVEMENTS e SEED_PURCHASEREQUESTS no banco de dados.

# **Logs Integração SEED x EME4 (Processos Produção)**

Integração Externa > Integração SEED > Logs Integração SEED x EME4 (Processos Produção)

Na grid são listados logs de ordens de produção e requisições de compras.

Para visualizar as informações nas abas [ ***Resumo/Detalhes***], basta clicar em um registro ou célula específica das colunas [***Planned Order ID***] e [***Purchase Request ID*** ].

Na imagem, abaixo, tem-se a requisição de compra (note que a coluna Purchase Request ID está preenchida), cujas informações foram gravadas na tabela SEED_PURCHASEREQUESTS. Na prática, esta requisição refere-se a compra de 5000 unidades do material 0801.0035 no dia 21/05/2020.

| O campo [ ***Planned Order ID***] = **Nro da OP no SEED **, porém, o** Purchase Request ID** é a concatenação de ID da Requisição no SEED + Data da Requisição + Produto da Requisição, pois as requisições de compras podem gerar IDs duplicados no SEED.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed10-1024x336.png)

**Aba Resumo**

Na aba [ ***Resumo*** ] são retornados os *selects* nas tabelas “tanquinho” do EME4 conforme o processo executado/consumido (requisição de compra/ordem de produção).

**Aba Detalhes**

Na aba [ ***Detalhes***], por sua vez, tem-se [***Data***], [***Hora***], [***Status***] da integração do EME4/SEED (Sucesso, Erro ou Ignorado), [***Nro. Docto EME4***], [***Nro. Transação SEED***], [***Tipo Movto EME4***], [***Tipo Movto SEED***] e [***Tipo Integra*** ] (Compras, Transf. MP/Componentes, Apontamentos Produção, Movto. Estoque (Sobra), Movto. Estoque (Perda), Finalização e Estorno Apontamentos Produção).

| As colunas **Planned Order ID** e **Purchase Request ID** nunca são preenchidas, ao mesmo tempo, em um registro/linha. Isto acontece porque o log será sempre de um único processo: Ordem de Produção **ou** Requisição de Compras.

**Exemplo 1.**

**SEED_PLANNEDORDERS**: ordem de produção 20402 finalizada com sucesso envolvendo 500 unidades solicitadas/produzidas (QUANTITY/YIELDED) do material 1190;

**SEED_MATERIALSBOM**: utilização de 15 componentes para produzir as 500 unidades do material 1190;

**SEED_PRODUCTIONEVENTS**: liberação para produção (STATUSID = 3), apontamentos da produção de 208 + 292 unidades do material 1190 (STATUSID = 4), finalização da produção com o objetivo de possibilitar diversas verificações, mas sem gerar movimentação/geração de documentos no EME4 (STATUSID = 7).

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed_7-1024x685.png)

| O campo [ ***Nro Transação SEED***] será sempre vazio quando [***Tipo Movto SEED***]**= PLANNEDORDERS **, isto porque a tarefa executada/consumida atualiza a tabela** SEED_PLANNEDORDERS** por OP e não há um ID de movimentação porque o tipo de documento/movimento será sempre transferência interna.

**Exemplo 2.**

**SEED_PLANNEDORDERS**: ordem de produção 21758 finalizada com erro envolvendo 1001/1005 unidades do material 0201.0005 solicitadas/produzidas (QUANTITY/YIELDED);

**SEED_MATERIALSBOM**: utilização de 3 componentes para produzir as 1005 unidades do material 0201.0005;

| Na tabela **SEED_MATERIALSBOM** são listados os campos [***ID***], [***COMPONENTMATERIALID***] e [***QUANTITY***]. O valor negativo no campo [***QUANTITY*** ] indica que a matéria-prima não será consumida/baixada. Trata-se de uma sobra que, portanto, gerará uma entrada de produção/estoque. Ex.: produção de uma embalagem plástica que, ao processar a matéria-prima “A” acabou gerando uma sobra “B” (outra matéria-prima ou material semiacabado).

**SEED_STOCKMOVEMENTS**: sobra (MOVEMENTTYPE = Leftover) de 5,8 unidades do material 0892.0006.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/Seed9-1024x512.png)

Confira a lista dos **possíveis erros** mostrados na aba [***Detalhes*** ], motivos e locais de ocorrência:

**Recurso não encontrado na OP e/ou nos eventos de produção!**
Indica que o campo “RESOURCEID” não foi informado na OP ou no evento de produção que está integrando.
Pode ocorrer na:

- inclusão do apontamento de entrada de produção/estorno de entrada de produção;
- inclusão da sobra/perda de produção e;
- finalização dos eventos da OP  (apontamentos/sobras/perdas).

**Almoxarifado não configurado para a máquina [“X”].**
Indica que não há almoxarifado configurado para o recurso/máquina informado.
Pode ocorrer na:

- inclusão do apontamento de entrada de produção/estorno de entrada de produção;
- inclusão da sobra/perda de produção e;
- finalização dos eventos da OP (apontamentos/sobras/perdas).

**As matérias primas [“X”] sofreram redução de quantidade na OP! Como a OP já sofreu apontamentos, favor lançar como sobra ao final do processo.**
Indica redução da estrutura da ordem de produção (que já possui apontamentos) na inclusão da transferência de estoque (envio para produção).

**Trf. p/ Produção: “Mensagem Genérica”.**
Indica erro genérico na inclusão da transferência de estoque (envio para produção).

**Trf. p/ Estoque (Retorno Produção): “Mensagem Genérica”.**
Indica erro genérico na inclusão de transferência de estoque (retorno da produção).

**Campos obrigatórios não preenchidos: “X”.**
Indica a necessidade de preenchimento de campos obrigatórios na inclusão de transferência interna.

**Entrada de Produção [“X”] não pode ser excluída para ser reintegrada pois a OP já contém movimentações de sobra/perda posteriores!**
**Limpe toda a integração e reintegre.**
Indica que há movimentações de perda/sobra posteriores já registradas na ordem de produção na integração do apontamento de produção.

**Apontamento produção: “Mensagem Genérica”.**
Indica erro genérico na inclusão do apontamento de produção.

# **Ajustar Consumo Produção (Mês)**

Integração Externa > Integração SEED > Ajustar Consumo Produção (Mês)

| O ajuste de consumo da produção deve ser executado com a premissa que o **processo de produção da OP esteja pausado,** ou seja, o ajuste gerado deve ser o último evento da OP para o mês/ano de competência requerido.

| Caso o usuário faça um ajuste dentro do mês, a data/hora de movimentação gerada (para ordem cronológica na integração com as movimentações do ERP) será a **data/hora atual**. Caso o usuário efetue o ajuste no início de um novo mês para o mês competência anterior será utilizado a data/hora movimentação igual ao último dia do mês e no último horário.

Informar [ ***Competência***] e clicar em [***Filtrar*** ].

Serão listadas as OPs e os componentes/matérias-primas consumidos em apontamentos efetuados e que não foram finalizados dentro do mês/ano de competência (evento de produção de finalização – StatusID = 7).

Pode-se, também, informar [ ***Competência***], números de [***OPs***] (separados por “,” ou “;”) e clicar em [***Filtrar*** ].

Ex.: Competência = 06/2020, OPs = 22186, 22195

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_1-1024x186.png)

Caso seja informado um mês/ano de competência ainda não encerrado será mostrada mensagem de alerta solicitando a confirmação (ou cancelamento) do usuário.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_2.png)

Os registros ref. componentes/matérias-primas por OP que já geraram ajustes dentro do mês/ano são listados em cinza.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_3.png)

Os registros que tiveram algum impeditivo para gerar o ajuste são listados em vermelho.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_4.png)

O campo [ ***Qdade. Chão de Fábrica*** ] refere-se a quantidade que deverá ser informada ao usuário de acordo com a quantidade pesada no chão de fábrica para aquele componente/matéria-prima e OP.

O cálculo efetuado é: (Qdade. Chão de Fábrica – A Consumir). Caso a diferença seja positiva, a quantidade será reduzida do consumo do último apontamento do mês. Caso contrário será acrescida.

Ao clicar em [ ***Ajustar*** ] será gerada uma ocorrência/log com usuário, data/hora e status, além do ajuste ficar disponível na integração com o SEED para execução.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_5.png)

Na tela [ ***Logs Integração SEED x EME4 (Processo Produção)*** ] é possível consultar as ocorrências de ajustes.

O ajuste ficará como **não** efetivado enquanto não tiver sido importado pela integração.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_6.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProducao_7.png)

Ao clicar em [ ***Reintegrar Selecionados***] exclui os detalhes de log com** Status **=**Erro** ou **Reintegrado** e executa a reintegração dos registros.

Ao clicar em [ ***Ações*** ]: 

**Limpar Detalhes Log – Status [ Erro ] (reintegração)**: exclui os detalhes de log com** Status = Erro** da OP, altera o status principal do log para Sucesso e permite reintegração.

**Limpar Detalhes Log – Status [ Reintegrado ] (legibilidade)**: exclui os detalhes de log com** Status = Reintegrado** da OP e melhora a legibilidade do log.

| As opções de “**limpeza manual**” são especialmente úteis nas reintegrações quando estas não são executadas de forma automática.

| A limpeza dos logs com erros **antes de executar a reintegração** fará com que, caso existam registros a integrar anteriores ao erro, que sejam integrados na ordem correta. 

## **Mensagens de Log**

**Log de Erro**

**Apontamento produção: Produto [ CODIGO_PRODUTO ] não possui Papel Composição configurado.**O produto deve possuir Papel Composição.

**Logs de Sucesso**

**Não registrado transferência de estoque pois a OP não contém nenhuma composição informada.**Não foi informada nenhuma composição na OP.

**Não registrado transferência de estoque de acordo com ficha de materiais da OP pois nenhuma composição transfere estoque.**Cliente não realiza transferência de estoque.

**Log de Sucesso/Erro**

**Recurso não encontrado na OP e/ou nos eventos de produção.**Quando não houver nenhum evento de produção e houver finalização será gerado log de sucesso, caso contrário será log de erro, pois o recurso é obrigatório para o processo de integração.

## **Transferência por Troca de Máquina**

| No evento de troca de máquina a **sobra em estoque de produção** seja retornada ao almoxarifado compras e retransferida ao almoxarifado da nova máquina. 

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_TrocaMáquina_1.png)

Máquina original [ ***Injetora02*** ]:

![](/images/2020/06/SEED_TrocaMaquina_2.png)

Transferência por Troca de Máquina de [ ***Injetora02***] para [***Injetora12*** ]:

![](/images/2020/06/SEED_TrocaMaquina_3-1.png)

| Os apontamentos efetuados serão lançados conforme a **última máquina programada**, ou seja, a máquina da liberação da OP (programada inicialmente) ou a última troca efetuada.

Apontamento [ ***Injetora02*** ]:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_TrocaMáquina_4.png)

Apontamento [ ***Injetora12*** ]:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_TrocaMáquina_5.png)

# **Consultar Ajustes Consumo Produção (Mês)**

Integração Externa > Integração SEED > Consultar Ajustes Consumo Produção (Mês)

Informar [ ***Data Inicial***] e [***Data Final***] e clicar em [***Filtrar*** ] para consultar as ocorrências de ajustes.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_8-1024x113.png)

Uma ocorrência de ajuste pode ser **excluída** desde que não tenha sido efetivada.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/06/SEED_AjustarConsumoProdução_9.png)

![](/images/2021/09/LogoGesti.png) 2020055001 – 2020058004 – 2020102475 – 2021095903

[Login – Seed Help Zendesk](https://seedhelp.zendesk.com/hc/pt-br/articles/360021055751-Instala%C3%A7%C3%A3o-do-Cliente-da-Integra%C3%A7%C3%A3o)
