---
title: Totali Commerce – Versões Liberadas
date: '2023-11-16'
description: 'Autoria: Departamento de Qualidade de Software Empresa: Totali Sistemas
  Ltda. www.totali.inf.br'
categories:
- Download Versões
- Totali
- Totali Commerce
tags:
- Totali Reforma Tributária
slug: totali-commerce-versoes-liberadas
featured_image: ''
---

Autoria: Departamento de Qualidade de Software

Empresa: Totali Sistemas Ltda.

[www.totali.inf.br](https://www.totali.inf.br/)

---

# Informativo

É necessário que seja efetuada a atualização primeiramente na “Base Treino” e somente depois de uma “Validação”, deverá ser realizada a atualização na “Base Oficial”, evitando impactos negativos no momento da migração.

---

# **Totali Commerce Versão 7.0R4**

**::: Data da Liberação: 31/01/2026**

Essa versão do Totali Commerce é compatível somente com as versões abaixo:

- Totali PoS a partir da 16.0r0.
- Totali Commerce Web a partir da 7.0 r0.
- Totali BI a partir da versão 3.3r04.

---

### **DownloadBanco de Dados e Executáveis dos Módulos**

Escolha o link de acordo com o tipo utilizado (**PostgreSQL ou Oracle**). Os executáveis usam o mesmo pacote.

<https://files.totall.com.br/instaladores/Commerce/7.0r4_257_Scripts_ora.zip> (BD Oracle)

<https://files.totall.com.br/instaladores/Commerce/7.0r4_257_Scripts_pg.zip>(BD PostgreSQL)

<https://files.totall.com.br/instaladores/Commerce/7.0r4_257_TotallCommerce.zip>(Executáveis)

### **DownloadTotali Middleware**

<https://files.totall.com.br/instaladores/Middleware/7.0/Instalador_TotaliMiddleware.zip>D

### **Download Totali Commerce Web**

<https://files.totall.com.br/instaladores/TotaliCommerceWeb/7.0/TotaliCommerceWebInstaller.zip>

---

### **Novidades e Correções**

**Order Desktop** – Corrigido travamento ao inserir itens com múltiplos usuários. Ticket 2026011225.

**Order Desktop** – Ajustado para carregar os dados cadastrados na natureza e também corrigida a validação da configuração do parâmetro para iniciar as validação da reforma. Ticket 2026013763.

---

# **Totali Commerce Versão 6.9R06**

Essa versão do Totali Commerce é compatível somente com as versões abaixo:

- Totali PoS a partir da 15.1B r0.
- Totali Commerce Web a partir da 6.9 r0.
- Totali BI a partir da versão 3.3r04.

---

### Downloads

Escolha o link de acordo com o tipo utilizado (**PostgreSQL ou Oracle**). Os executáveis usam o mesmo pacote.

#### Banco de Dados e Executáveis dos Módulos

<https://files.totall.com.br/instaladores/Commerce/6.9r6_256_Scripts_ora.zip> (BD Oracle)

<https://files.totall.com.br/instaladores/Commerce/6.9r6_256_Scripts_pg.zip>(BD PostgreSQL)

<https://files.totall.com.br/instaladores/Commerce/6.9r6_256_TotallCommerce.zip>(Executáveis)

#### Totali Middleware

<https://files.totall.com.br/instaladores/Middleware/6.9/Instalador_TotaliMiddleware.zip>

#### Totali Commerce Web

[https://files.totall.com.br/instaladores/TotaliCommerceWeb/6.9/TotaliCommerceWebInstaller.zip](https://files.totall.com.br/instaladores/TotaliCommerceWeb/6.8/TotaliCommerceWebInstaller.zip)

---

### **Novidades e Correções**

- Sem novas alterações nessa liberação.

---

# **Histórico Geral**

## **Versão 6.9**

### Release 4

**Backoffice –** Corrigido o comportamento dos botões de relatório do order, backoffice e delivery para mostrar os relatórios customizados corretamente. Ticket 2025116383.

**Middleware Service / WSLocal –** Ajustes no funcionamento das operações de cartão de crédito e débito na integradora Auttar. Ticket 2025095874.

**Backoffice –** No registro de compra, alterado para subtrair o valor do icms da base do pis e do cofins da visão do fornecedor, assim não mexendo na formação do valor de preço de venda. Ticket 2025091354.

**Backoffice** – Correção na pesquisa de produtos por grade quando seleciono um tipo específico de ordenação. Ticket 2025078218.

**Backoffice** – Não aparecia o saldo em transito de especificos estoques. Ajustada a consulta dos estoques. Ticket 2025091397.

**Backoffice** – Validação de grades novas após remoção da BDE do cadastro de produtos. Ticket 2025102079.

### Release 2

**Banco de Dados –** Criadas as novas tabelas para contemplar a reforma tributária. Ticket 2025053450.

### Release 1

Contempla todas as correções e novidades liberadas na versão 6.8r04

### Release 0

**Pos Pro –** Implementada a rotina de itens/vendas canceladas. Usuário deve informar a razão do cancelamento de uma venda ou de um item da venda. Ticket 2025047643.

**Middleware Service –** Implementada rotina para integrar automaticamente à plataforma RDStation, todas as operações de venda que possuam uma origem de venda definida no DAV. Ticket 2025049067.

###

## **Versão 6.8**

### Release 6

### Release 5

**Middleware Service/WSLocal –** Ajustado o correto resgate de DAV com itens com quantidade decimal. Ticket 2025075864.

**Commerce Web –** Na tela de Separação de Mercadorias, adicionado campo de busca pelo número do pedido. Ticket 2025068961.

**Order Desktop –** Corrigido erro ao abrir um DAV, onde ocorria erro de divisão por zero. Ticket 2025066777.

**Backoffice –** Inconsistência no cadastro de usuários na validação da senha e confirmação de senha. Ticket 2025051564.

**Order Desktop –** Recalcular valores quando um item no DAV não atende mais os critérios da campanha de promoção. Ticket 2025049053.

### Release 4

**Commerce Web –** Corrigida inconsistência ao gerar nota de romaneio, relacionado à quantidade pendente. Ticket 2025051154.

**Bando de Dados –** Ocorria erro de divisão por zero no relatório de Vendas Nota a Nota. Corrigida a expressão da view TV_VEN que gerava o erro de divisão por zero. Ticket 202506329 .

**Backoffice –** Não permitia cadastrar um parceiro “Revenda” sem Inscrição Estadual. Ajustado regra de validação para considerar a opção de “Permite cliente revenda sem IE”, quando marcada no Totali Config. Ticket 202505323.

**Banco de Dados –** Cliente desejava controlar os juros abatidos, ou seja, separar em uma conta financeira todo juro que a loja poderia receber, mas foi perdoado. Realizados os ajustes solicitados. Controle dos juros podem ser visualizados no Backoffice, em: Principal > A Receber > Vendas > Receber e também em: Principal > Fluxo Financeiro > Extrato > Contas Numerárias. Ticket 202505272 .

**Middleware Service –** Estorno de uma parcela paga em cartão (com Valor de taxa).  Ao recriar a parcela em aberto, gerava o valor da parcela descontando o valor da taxa. Isso causava divergência nos lançamentos financeiros, gerando lançamentos inconsistente. Foi ajustado no middleware a integração do estorno, adicionando o valor da taxa ao valor da parcela. Ticket 2025051154.

**Middleware Service/WSLocal –** Consultar dados de leiaute de boletos emitidos pelo Pos Pro para impressão. Ajustada a consulta à retaguarda para que a carga dos dados do portador abranja todos os campos relacionados ao layout do boleto. Ticket 202504288 .

**Banco de Dados –** Integração. O cliente não tem as filiais 008 e 009 importadas, por isso gera o erro. Ajustado para a integração ocorrer normalmente, informando que a filial não existe quando não tem filial, e importar o que tem filial. Ticket 2025047279.

**Middleware Service –** Ao tentar integrar pedido com 4 casas decimais gera erro. Ajustado para gerar novos DAV com 4 dígitos (QTDITE com quantidade fracionada). Ticket 2025048116.

**Backoffice / Mid Service –** Não estava gerando arquivo PDF de carta de correção eletrônica devido a XML de retorno do evento conter acentuação. Ajustado tratamento de encoding no componente ACBR. Ticket 2025045320.

**Backoffice –** Processo de união de grades não estava ocorrendo corretamente.  Adicionadas regras de negócio na tela de união de grades referentes à customização aplicada na versão 6.4 no cadastro de produtos, onde foi adicionado um novo índice exclusivo na tabela tt_graxmdv. Com o ajuste, é verificada a existência do índice e aplicado o filtro corretamente durante a rotina de atualização dos dados. Ticket 2025045320.

**Backoffice –** Usuário com permissão para recalcular saldo de produto, não conseguia realizar a ação.  Ajustado para que o usuário que possua permissão específica, deve permitir fazer o recálculo do saldo do produto. Ticket 2025032972.

**Backoffice –** Usuário com permissão para recalcular saldo de produto, não conseguia realizar a ação.  Ajustado para que o usuário que possua permissão específica, deve permitir fazer o recálculo do saldo do produto. Ajustado para fechar os módulos clicando no “x”.  Ticket 2025028689.

**Backoffice –** Na tela Formação de Preço pelo Custo e relatório Espelho de Notas não apresentavam os mesmo valores de percentual de lucro e preço. Realizado o ajustes para que os valores sejam os mesmos apresentados.  Ticket 2024097284.

### Release 2

**Banco de Dados / Middleware Service** – Não estava sendo gravado no banco de dados as informações de peso dos produtos. Criada uma parametrização que visa possibilitar a gravação em banco de dados, das informações de peso do produto quando o mesmo tiver valores informados no cadastro.  Ticket 2024035407.

**Order Desktop** – Ao gravar uma DAV com produtos do tipo kit e com substituição tributária, não estava sendo calculado o ST. Feito ajuste na regra de negócio que zerava o ST quando o item é um kit na geração do DAV. Ticket 2024117607.

**Middleware Service** – Arquivos de retorno do banco SICOOB não estavam sendo processados. Realizada correção para processar corretamente os arquivos de retorno. Ticket 2025045432.

**Order Backoffice** – Ao consultar o histórico do cliente e fazer a impressão, retornava erro de consulta. Corrigido os SQL de consulta dos relatórios de Dívidas e Resumo na tela de Histórico de Parceiros.  Ticket 2025049987.

**Banco de Dados / Totali Delivery** – As vendas importadas do e-commerce Webstore, estavam sendo faturadas pelo Commerce Web e ficavam pendentes na tela de distribuição de carga. Realizada a alteração na trigger que muda a situação para “Entregue” na tabela de Itens de Volume (TT_IVO). Ticket 2024072874.

**Middleware Service** – Não estava inserindo a placa do veículo de transporte no campo próprio da NF-e quando a nota tinha frete. Realizada implementação no Middleware para adicionar novo campo na consulta de retaguarda (campo relacionado à placa do veículo). Realizada implementação no PoS Pro para destacar na nota a placa do veículo informado no orçamento. Campo também foi adicionado à tela de complementos para ser modificado caso necessário. Ticket 2025017283.

**Order Backoffice** – Ao cadastrar um novo usuário e informar o código externo, retornava erro de campo vazio mesmo com dados informados. Realizada correção para permitir gravar o código externo do novo usuário.  Ticket 2025046150.

**Order Backoffice** – Apresentava erro ao logar no módulo devido a uma inconsistência no cadastro de usuários. Feito ajuste para possibilitar o cadastro de novos usuários e alterações em usuários já cadastrados. O ajuste já corrige a inconsistência no momento do login do usuário.  Ticket 2025043083.

**Banco de Dados –**Relatório de vendas parou de mostrar os descontos aplicados nas vendas. Feita uma alteração no metadados para adicionar uma expressão para voltar a exibir descontos e taxas aplicadas nas operações de venda. Ticket 2025026474.

### Release 1

**Order Desktop** – Correção de uma inconsistência que removia o desconto do item 01, ao adicionar um novo item no DAV. Ticket 2025023355.

## **Versão 6.7**

### Release 7

**Banco de Dados / Middleware Service** – Não estava sendo gravado no banco de dados as informações de peso dos produtos. Criada uma parametrização que visa possibilitar a gravação em banco de dados, das informações de peso do produto quando o mesmo tiver valores informados no cadastro.  Ticket 2024035407.

**Order Desktop** – Ao gravar uma DAV com produtos do tipo kit e com substituição tributária, não estava sendo calculado o ST. Feito ajuste na regra de negócio que zerava o ST quando o item é um kit na geração do DAV. Ticket 2024117607.

**Middleware Service** – Arquivos de retorno do banco SICOOB não estavam sendo processados. Realizada correção para processar corretamente os arquivos de retorno. Ticket 2025045432.

**Order Backoffice** – Ao consultar o histórico do cliente e fazer a impressão, retornava erro de consulta. Corrigido os SQL de consulta dos relatórios de Dívidas e Resumo na tela de Histórico de Parceiros.  Ticket 2025049987.

**Banco de Dados / Totali Delivery** – As vendas importadas do e-commerce Webstore, estavam sendo faturadas pelo Commerce Web e ficavam pendentes na tela de distribuição de carga. Realizada a alteração na trigger que muda a situação para “Entregue” na tabela de Itens de Volume (TT_IVO). Ticket 2024072874.

**Middleware Service** – Não estava inserindo a placa do veículo de transporte no campo próprio da NF-e quando a nota tinha frete. Realizada implementação no Middleware para adicionar novo campo na consulta de retaguarda (campo relacionado à placa do veículo). Realizada implementação no PoS Pro para destacar na nota a placa do veículo informado no orçamento. Campo também foi adicionado à tela de complementos para ser modificado caso necessário. Ticket 2025017283.

**Order Backoffice** – Ao cadastrar um novo usuário e informar o código externo, retornava erro de campo vazio mesmo com dados informados. Realizada correção para permitir gravar o código externo do novo usuário.  Ticket 2025046150.

**Order Backoffice** – Apresentava erro ao logar no módulo devido a uma inconsistência no cadastro de usuários. Feito ajuste para possibilitar o cadastro de novos usuários e alterações em usuários já cadastrados. O ajuste já corrige a inconsistência no momento do login do usuário.  Ticket 2025043083.

**Banco de Dados –**Relatório de vendas parou de mostrar os descontos aplicados nas vendas. Feita uma alteração no metadados para adicionar uma expressão para voltar a exibir descontos e taxas aplicadas nas operações de venda. Ticket 2025026474.

### Release 6

**Banco de Dados** – Correção de erros, tanto na abertura das telas como na carga dos registros após atualização do PostgreSQL para versão 16. Ticket 2025039308.

**Banco de Dados**– Correção para sistema gravar a série padrão de venda do cliente quando definida pelo usuário. Ticket **2025035376**.

**Backoffice** – Ao tentar gravar um compromisso, apresentava a mensagem de erro. Ticket 2025029462.

**Middleware Service** – Sistema enviando todas as marcas para o Magazord sendo que apenas um item está como envia para e-commerce. Ticket 2025018863 / 2025019968.

**Backoffice** – Em Principal > Compras > Pedidos > Registro, a opção salvar e imprimir “Apenas Itens em Aberto (A-Z). Não funcionava, trazendo sempre todos os itens do DAV. Ticket 2025025736.

**Config** – Erro de abertura de tabelas ao logar no módulo em PostgreSQL16. Ticket 2025023824.

**Order Desktop** – Valor do item vindo de campanha de promoção voltava ao valor de tabela quando o usuário troca de abas. Ticket 2024035468.

**Backoffice** – Correção de erros, tanto na abertura das telas como na carga dos registros após atualização do PostgreSQL. Ticket 2024102924.

**Commerce Web** – Implementação realizada para permitir a definição de um valor de frete e seguro diferente do orçamento original, caso ele seja de e-commerce. Se o orçamento não for de e-commerce, a funcionalidade original é mantida, ou seja, a alteração não é permitida. Ticket 2024103147.

**Order Desktop** – Não estava respeitando a quantidade mínima para aplicar o vlaor definido no acordo comercial. Ticket 2025035842.

### Release 5

**Totali Order** – Cliente fazia um pedido no Order e alterava o valor unitário do primeiro item e salvava o pedido. Feito isso, o mesmo acessava novamente o pedido e inseria mais um item.  Após essa ação, o valor unitário do primeiro produto que foi alterado, voltava a ser o valor original. Ticket 2025023355.

**Totali Delivery** – Na tela de login, havia uma inconsistência específica dessa versão que, ao clicar em [Sair], gerava um erro de SQL. Ticket 2025022745.

**Totali Config** – Criado um campo correspondente na aba Produto → Múltiplos Estoques onde é possível informar o código externo. Ticket 2025023223.

**Banco de Dados** – Documentado o relacionamento entre o campo [VDES] e a tabela TT_REC para possibilitar criar relatórios de recebimentos e valores de descontos concedidos. Ticket 2024075396.

**Banco de Dados** – Ajustes nas funções SaldoCCVinculados e FaturaClienteGlobal para evitar o erro de valores diferentes nos faturamentos. Ticket 2025026478.

**Order Desktop** – Removida a gravação concomitante do DAV, que fazia com que, ao inserir os itens e fechar a janela, o DAV fosse gravado na retaguarda, sem que o usuário fizesse a gravação manualmente. Ticket 2025027284.

**Middleware Service** – Nas devoluções feitas no Commerce Web, ajustado para sempre imprimir a nota para o cliente. O comando de impressão é dado pelo Middleware Service. Ticket 2025012388.

**Middleware Service / WSLocal** – Foi feita uma correção para que, caso a flag no arquivo XML [indIEDest] seja diferente de [Não Contribuinte], a tag [ICMSUFDest] não seja exibida no XML. Isso evitará futuras rejeições quando for possível cadastrar no BackOffice, um cliente com IE = ‘ISENTO’ e Contribuinte de ICMS = True. Ticket 2025018767.

**Totali Backoffice** – Melhoria no método de gravação para aumentar a performance na gravação de produtos com grade. Ticket 2024121520.

### Release 4

**Banco de Dados** – Parametrizada a funcionalidade de busca pelo código do cliente no Pos Pro. Parâmetro ativo adiciona novo botão à tela. Botão pode ser ativado e desativado com um clique. Ao ser desativado, a busca volta para o padrão, trazendo os resultados pelo documento o pelo nome do cliente.Ticket 2024097284.

**Middleware Service** – Melhoria na tela de Recebimento de Débitos ao usar o botão [Atualizar Dados] na integração com outros sistemas. Obriga usuário a selecionar o cliente antes de atualizar os débitos. Permite a busca do cliente informando o documento com pontuação. Ticket 2024082397.

**Totali Backoffice** – Ajuste na para permitir, na tela de Planos de Pagamento, a configuração do número de dias para instrução de protesto nas operações de venda com boleto bancário. Ticket 2025017771.

**Totali Backoffice** – Ajustado sistema para listar recebimentos abertos provenientes do sistema anterior do cliente e permitir que sejam alterados e gravados na tela de recebimentos. Ticket 2025011943.

**Totali Order** – Corrigida inconsistência que fazia retornar um item deletado ao gravar e reabrir a Pré_Venda. Ticket 2024126470.

**Totali Commerce Web** – Na tela Imprimir Separação, foi implementada uma limitação na quantidade de dados a serem exibidos. Com a melhoria, somente os registros do dia corrente serão exibidos, acelerando o acesso aos dados. Foram mantidos os filtros de data e demais filtros para ampliar a pesquisa, de acordo com a necessidade do usuário. Ticket 2024124988.

**Middleware Service** – Na integração com o portal de E-commerce Webstore, foi adicionada mais uma camada de segurança na integração do pedidos para evitar a integração em duplicidade. Ticket 2024118320.

**Middleware Service** – Melhoria na integração via tabelas TI de forma automática. Ticket 2025013533.

**WSMiddleware & Middleware Service** – Implementada a possibilidade de integrar as notas no Totali Monitor em um servidor em outra filial, informando um endereço IP e Porta. Ticket 2025013533.

**Totali Backoffice** – Melhoria na tela de registro de pedido de compras. Adicionada a coluna [Referência do Fornecedor] para facilitar o dia a dia do cliente. Ticket 2024050633.

**Totali Order** – Corrigido o cálculo do frete no DAV quando cliente utiliza a política de frete configurada por região associada a produtos que possuem desconto no frete em sua configuração. Ticket 2023102956.

**Totali Commerce Web** – Implementado um controle de exibição das notas para limitar a quantidade de registros a serem exibidos através de um menu onde o usuário pode escolher para exibir os registros nas opções: Hoje, Ontem, Última Semana, Último Mês ou definir um Período entre duas datas. Ticket 2024128232.

**Totali Commerce Web** – Ajustes na tela de devolução para não permitir devolução de notas de faturamento com nota de remessa vinculada no mesmo processo. Permitido somente a devolução por etapas, seguindo a ordem de emissão das notas. Ticket 2024111468.

**Totali Commerce Web** – Ajustes no processo de controle de entrega quanto ao uso dos comandos para Reenviar ou Devolver os itens que tiveram problemas na entrega e foram marcados como tal. Ticket 2024083340.

### Release 3

**Totali Order Desktop** – Ajuste no cadastro de planos de pagamento que, ao alterar/zerar os acréscimos, estava causando erro de leitura na base do Grid e erro no recalculo das parcelas. Ticket 2025018028.

**Banco de Dados** – Corrigido funcionamento e limpeza do campo para carregar corretamente a serie preferencial dos clientes quando cadastrado ou limpar o campo quando não há serie cadastrada. Ticket 2024127916.

**Totali Order Desktop** – Não aparecia o botão imprimir na manutenção de notas. Ticket 2024123544.

**Totali WSMiddleware / Middleware Sercie / WSLocal / Commerce Web** – Implementado telas para configurações de impressão do comprovante de depósito em Conta Corrente para determinada empresa. É possível definir a impressora e modelo padrão para esta impressão. Ticket 2024128933.

**Banco de Dados / Pos Pro** – Criado parâmetro de sistema EXIBIR_PARC_FILIAIS para definir se devem ser exibidas apenas as parcelas da filial de operação ou não. Caso True, serão exibidas na tela de Recebimentos (Função 400) apenas as parcelas em aberto da filial de operação. Caso False (padrão), a tela exibirá as parcelas em aberto de todas as filiais. Implementado no PoS Pro o filtro das parcelas conforme parâmetro de sistema. Ticket 2024127374.

**Totali Middleware Service** – Ajuste para inserir a observação da nota na emissão da nota de simples remessa que estava ficando em branco. Ticket 2024124946.

**Totali Commerce Web** – Ajuste para filtrar corretamente as notas já emitidas no processo de romaneio. Ticket 2024115076.

**Totali Backoffice** – Implementado a impressão do recibo de contas a receber. Ticket 2024113694.

**Totali Backoffice** – Disponibilizados novos campos para serem adicionados ao recibo de contas a pagar. Ticket 2024112812.

**Totali Config / Order Desktio** – Criada nova opção no Totali Config para abrir a tela de cadastro de ambientes. No Order, coluna “Ambiente” aparece na aba “Itens”. Ticket 2024110691.

**Banco de Dados** – Ajuste na Formação de preço de custo Simulado e pela Compra. Ticket 2024097284.

## **Versão 6.6**

### Release 5

**Totali Backoffice** – Correção na tela de geração de etiquetas onde estava gerando quantidade errada de etiquetas a serem impressas. Ticket 2024094271.

**Totali Backoffice** – Correções ortográficas nas telas de cadastro de divisões e subdivisões de grade. Ticket 2024094083.

**Totali Middleware Service / WSLocal** – Ajuste para que um usuário cadastrado como Administrador esteja visível no Pos na lista de vendedores. Ticket 2024025856.

**TTsped** – Sequenciador estourou o tamanho do campo e foi alterado todo o script para suportar tamanho 999.999. Ticket 2024103816.

**Totali Backoffic**e – Ajuste na tela de geração de pedidos de reposição para inserir a quantidade cancelada de itens e manter a quantidade pedida. Ticket 2024084672.

**Banco de Dados / Totali Order Desktop** – Ajuste para gerar valor de ST no DAV, quando há condições para tal. Ticket 2024061740.

**Totali Backoffice** – Ajuste na tela de Distribuição de Estoque e na tela de Sugestão de Compras para que o Saldo do item na Posição atual do estoque seja igual a tela Saldo Estoque. Ticket 2024032541.

**Totali Backoffice** – Ajuste na tela de distribuição de estoque para que sejam exibidas somente as filiais selecionadas envolvidas. Ticket 2023079570.

**Totali Middleware Service** – Só incrementar o sqfat no banco de dados depois do recebimento da pendência no Totali Pos. Ticket 2024116935.

**Totali Middleware Service / WSLocal** – realizada uma alteração no processo de rateio de desconto no WSLocal para evitar que, em casos de diferença no valor do rateio, o valor da diferença não seja aplicado ao primeiro produto caso o valor desse produto seja menor que a diferença gerada. Ticket 2024124847.

**Banco de Dados / Totali Backoffice** – Foram feitos ajustes no método de gravação para garantir que a subquery não traga duplicidade e na macro para garantir a existência de dados na chave estrangeira. Ticket 2024112713.

**Totali Backoffice** – Corrigido erro no cadastro que ocorria ao reativar um produto. Ticket 2024101033.

**Totali Backoffice** – No Histórico do Parceiro, ajustado para mostrar o tipo da transação no final da data. “V” para vendas e “C” para compras. Ticket 2024051956.

**Totali Middleware Service** – Corrigida situação onde, ao fazer uma devolução no Pos, gerava o crédito na Conta Corrente de outro cliente. Ticket 2024027271.

**Totali Order Desktop** – Corrigida a consulta dos produtos sugeridos ao fazer um novo DAV em que o produto inserido possui uma sugestão de outro produto. Ticket 2024019627.

**Totali Middleware Service** – Corrigida o envio correto das variações de produtos quando uma delas estava desativada. Ticket 2024092491.

### Release 4

**Totali Middleware Service** –  Na devolução de venda ao consumidor, gerar o crédito ao cliente informado no momento da operação ou respeitar o cliente original caso já tenha sido informado na venda. Nas devoluções de venda, é obrigatório haver um cliente válido para geração de NF-E. Ticket 2024117836.

**Totali Middleware Service** –  Na integração de pedidos da Webstore, as datas não estavam compatíveis com o pedido quando visualizados no Order desktop. Ajustado o formato da data ao integrar os pedidos. Ticket 2024111966.

**Totali Middleware Service** –  Na integração de produtos para Webstore, feito ajuste para não integrar preço de venda de produtos desativados ou cujo item de grade esteja desativado. Produtos com variações e preços diferentes, exibir o menor preço entre os itens da grade. Ticket 2024092491.

**Totali Middleware Service** –  Na integração de produtos para Webstore, feito ajuste para integrar o estoque somado quando são utilizados o estoque de duas ou mais filiais. Ticket 2024102425.

**Totali Backoffice** –  Correção no cadastro de parceiros quanto às condições em que se pode e não se pode marcá-lo como “Contribuinte de ICMS”. Ticket 2024118771 e 2024115217.

**Totali Backoffice** –  Em Principal > Produtos > Manutenção foi criado campo “Grade Ativa?” para ativar ou desativar a grade e ajustada consulta de acordo com o filtro de última compra. Ticket 2024070977.

**Totali Order** –  Ajustado o cálculo dos campos de desconto/acréscimo dos itens do pedido. Ticket 2024116411.

**Totali Order** – Ajustado o sistema para que ao habilitar o a configuração “EXIBE_LUC_GRIDIOR ” o sistema apresente os campos “%Markup” e “%Comissão” sem a obrigatoriedade da opção concomitante. Ticket 2024115522.

**Totali Order** – Corrigida inconsistência que ocorria na validação do estoque do produto que não levava em consideração o fato de ser um produto Tinta. Ticket 2024024755.

**Totali Pos Pro** – Não pedir autorização de venda somente quando o limite de conta corrente for superado. Ticket 2024113108.

**Banco de Dados** – Alterada função para implementar a lógica de produto ativado ou não por filial. Ticket 2024101040.

**Totali Sped** – Corrigida inconsistência que gerava erro de unidade de medida na exportação do arquivo de Sped fiscal. Ticket 2024075132.

### Release 3

**Totali Backoffice** –  Erro ao tentar gravar novas divisões e subdivisões no cadastro de produto. Ticket 2024091908.

**Totali Backoffice** –  Ajustada a validação para informar ou não informar um documento válido ao cadastrar um novo cliente. Ticket 2024085259.

**Totali Backoffice** –  Ajustada inconsistência que causava erro na duplicação de cadastro de produtos. Ticket 2024084916.

**Totali Backoffice** –  Ajustados os tamanhos dos campos do relatório principal e dos sub-relatórios para não cortar os valores ao serem exibidos. Ticket 2024084894.

**Totali Backoffice** – Corrigido os controles de gravação do campo “Contribuinte de ICMS” e melhoria de edição dos controles, habilitando/desabilitando e tornando-os visíveis/invisíveis de acordo com o valor do banco de dados. Ticket 2024081528.

**Totali Backoffice** – Inconsistência ao clicar no ícone [Financeiro] da tela de registro de compras. Ticket 2024076991.

**Totali Backoffice** – Alterado no sistema para utilizar o novo parâmetro PIS_S_ICMS_VEN e PIS_S_ICMS_COM adequadamente. Ticket 2024055614.

**Totali Backoffice** – Corrigida inconsistência ao gerar impressão de etiquetas. Ticket 2024017586.

**Banco de Dados** – Alterado banco para impedir a geração errada do item de remessa que vem do Totali Checkout. Ticket 2024044856.

**Banco de Dados** – Erro ao excluir um papel no cadastro de usuários no Backoffice. Ticket 2024023631.

**Banco de Dados** – Coluna [Saldo B] da aba [Custo Médio] da tela de Histórico do Produto deve estar de acordo com o saldo real. Ticket 2023114875.

**Banco de Dados** – A importação de itens de compras na integração não estava funcionando devido a problemas na hora de integrar com a grade de produtos. Os mesmos estavam com espaços e na hora da importação do item de compra. Ticket 2023123109.

**Banco de Dados** – Ajustes na integração do código do IBGE nos cadastros de clientes. Ticket 2024102624.

**WSMiddleware** – Implementação para permitir gravar nome de impressora com até 100 caracteres. Ticket 2024067035.

**TTSped** – Vendas integradas que estavam com o campo [TIPTRO = NULL] antes não eram exportadas no arquivo. Ticket 2024103794.

**TTSped** – Criado um processo para validar quais são as unidades de medidas que precisam serem entregues nos registros 190. Ticket 2024075132.

**TTSped** – Corrigido erro ao gerar SPED Contribuições: ORA-00932: tipos de dados inconsistentes:. Ticket 2024063357.

**Order Desktop** – Feito ajuste/melhoria para adicionar o valor do frete, caso a opção de “Somente Orçamento” seja alterado para “Loja Entrega”. Ticket 2024092474.

**Order Desktop** – Item promocional inserido no DAV que ativava desconto em outro item, oriundo de campanha de promoção cadastrada no Commerce Web, quando retirado do DAV, não fazia com que o item que o outro item voltasse ao preço original. Ticket 2024081011.

**Order Desktop** – Corrigida inconsistência que, ao inserir vários itens no DAV, o cursor sempre voltava para o primeiro item, ao invés de se posicionar na última linha. Ticket 2024074478.

**Order Desktop** – Ao utilizar um produto com promoção ativa, se um outro plano de pagamento era selecionado, o valor do produto com desconto não era recalculado. Ticket 2024050828.

**Middleware Service** – Integração eme4. Melhorada a rotina para destacar o nome fantasia do cliente no quadro de informações adicionais da nota. Ticket 2024027002.

**Middleware Service** – Implementando consulta de endereço caso não venha na importação do xml. Ticket 2024032987.

**Commerce Web** – Criada uma função e um evento que preenche o o endereço assim que se seleciona um parceiro na tela de reimpressão de CF em NF. Ticket 2024103077.

**Commerce Web** – Botões de avanço e retorno na tela de parâmetros não estavam funcionais. Ticket 2022048610.

**Commerce Web** – Na tela de reimpressão de CF em NF, foram realizados ajustes para carregar automaticamente o endereço do parceiro selecionado. Ticket 2023055146.

### Release 2

**Totali Backoffice** –  Corrigido o cálculo do ICMS ST na formação por preço simulado. Ticket 2024077778.

**WSMiddleware / Banco de Dados** – Incluída função para associar o código IBGE ao endereço associado ao cliente. Feita a correção do objeto que grava os dados da integração FRAGA. Ticket 2024066198.

### Release 1

**Totali Backoffice** –  Incluído na tela de pesquisa de produtos um novo checkbox [Todas as Tabelas de Preço], permitindo opção para pesquisar em todas as tabelas, quando pesquisar por produtos desativados.. Ticket 202404/7198.

**Totali Backoffice** – Corrigida inconsistência de erro de chave estrangeira ao cancelar uma nota de compra. Ticket 202403/5487.

**Banco de Dados** – Correção na na função que calcula os juros. Ticket 202405/3421.

**Banco de Dados** – Ajuste para atualizar corretamente a tabela IBPT no Totali PoS. Ticket 202405/2020.

**Totali Middleware Service** –  Ajuste para Integrar produtos que possuem mais de uma referência de venda no painel da Webstore. Ticket 202405/0840.

**Banco de Dados** – Ajuste para evitar quebra entre na inserção de endereços de email na cadastro do cliente. Correção impacta na geração de arquivo de remessa de boletos via Commerce Web. Ticket 202404/6355.

**Totali Backoffice** – Ajuste na tela de manutenção de script para não esconder o acesso ao menu “Ação”.. Ticket 202404/5630.

### Release 0

**Totali Backoffice** – Criado novo recurso na tela Problemas na Base de Dados para Reprocessar os lançamentos financeiros inconsistentes. Ticket 202403/2992.

**Totali Backoffice** – Na tela [Cadastro de Parceiros], guia [Identificação] foi criada a opção [Contribuinte de ICMS] que pode ser ativada ou desativada quando o parceiro for Consumidor Final e quando for Revenda, não pode ser desmarcada. Ticket 2023071/1330.

**Totali Backoffice** – Implementada a possiblidade de gerar pedidos de reposição agrupados por departamento ou classes e com limitação da quantidade de itens por pedido. Ticket 202401/4510.

---

## **Versão 6.5**

### Release 5

**Totali Backoffice** –  Incluído na tela de pesquisa de produtos um novo checkbox [Todas as Tabelas de Preço], permitindo opção para pesquisar em todas as tabelas, quando pesquisar por produtos desativados.. Ticket 202404/7198.

**Totali Backoffice** – Corrigida inconsistência de erro de chave estrangeira ao cancelar uma nota de compra. Ticket 202403/5487.

**Banco de Dados** – Correção na na função que calcula os juros. Ticket 202405/3421.

**Banco de Dados** – Ajuste para atualizar corretamente a tabela IBPT no Totali PoS. Ticket 202405/2020.

**Totali Middleware Service** –  Ajuste para Integrar produtos que possuem mais de uma referência de venda no painel da Webstore. Ticket 202405/0840.

**Banco de Dados** – Ajuste para evitar quebra entre na inserção de endereços de email na cadastro do cliente. Correção impacta na geração de arquivo de remessa de boletos via Commerce Web. Ticket 202404/6355.

**Totali Backoffice** – Ajuste na tela de manutenção de script para não esconder o acesso ao menu “Ação”.. Ticket 202404/5630.

### Release 4

**Totali Backoffice** – Tela “Tabela de Divisões” exibindo nome do campo ao invés do nome do Label. Ticket 202404/3046.

**Totali Backoffice** – Corrigida situação que impedia o usuário de cancelar uma nota de compra. Ticket 202311/5141.

**Totali Backoffice** – Ajuste na seleção dos dados, melhorando a condição para identificar se for banco SICREDI com 10 posições, então procurar pelo [Nosso Número] na tela de Manutenção de Cobranças Escriturais. Ticket 202403/3948.

**Totali Order Desktop** – Melhoria geral de performance e correção específica da inconsistência que causava perda das configurações de tabela de preços selecionada, quando há tabelas exclusivas por filial. Ticket 202312/5464.

**Totali Config** – Não estava permitindo redimensionar a tela ou arrastar para outra área ou tela. Ticket 202404/1902.

**Totali Config** –  Correção na gravação de novas alíquotas de ICMS, melhoria na performance geral na rotina de gravação. Ticket 202403/4710.

**Totali Order Desktop** – Ajuste no erro ao inserir mais de um item tinta na DAV. Ticket 202403/6572.

**Totali Order Desktop** – Melhoria na visualização da descrição e especificação para produtos do tipo Tinta/Tintométrico. Ticket 202403/6573.

**Totali Order Desktop** – Não estava mostrando o cálculo para as colunas [A VISTA] e [Desconto (%)] tanto na inclusão da tinta, quanto na recuperação do DAV para qualquer tipo de produto. Implementadas as correções para garantir os dados apresentados nas respectivas colunas, tanto na inclusão quanto na recuperação do DAV. Ticket 202403/5215.

### Release 3

**Totali Backoffice** – Implementada opção [Finalidade] na tela de inventário, permitindo inventariar produtos de acordo com a finalidade definida no cadastro. Ticket 202308/9310.

**Totali Backoffice** – Inclusão da coluna [Situação] no campo [% Redução Interno] no cadastro de produtos e mensagem informativa ao cliente em caso de seleção de algum percentual que esteja desativado. Ticket 202402/2134.

**Totali Sped**– Ajuste do SPED para exportar o cupom de modelo 65 como [Sem Frete], quando não tiver valor de frete informado. Ticket 202403/6562.** Totali Middleware Service**– Ajuste para filtrar títulos cancelados na opção A Receber > Geração de Boletos no Commerce Web. Ticket 202402/5766.

**Totali Middleware Service** – Ajuste na validação correta do parâmetro que anula as funções do menu no PoS quando a referência do produto possui apenas três dígitos. Ticket 202309/7172.

**Totali Middleware Service** – Realizadas implementações para correção de recebimento de parcelas com valor baixo (R$ 0,01) + outras parcelas em cartão de crédito parcelado. Ticket 202403/0696.

**Banco de Dados** – Ajustes para melhorar a compatibilização dos dados exibidos exibidos no validador do Sped Fiscal e as informaççoes geradas pelos nosso relatórios. Ticket 202308/8474.

**Totali Backoffice** – Ajuste no cadastro de usuário para melhorar o entendimento sobre o percentual de desconto que o usuário pode autorizar. Ticket 202403/3549.

**Totali Delivery** – Feita a retira de uso da BDE e melhorada a performance na tela de distribuição de carga. Ticket 202312/0719.

**Totali Backoffice** – Ajuste no percentual de desconto que o usuário pode autorizar que estava permitindo valor superior a 100%. Ticket 202403/1953.

**Totali Backoffice** – Implementado um botão para marcar NFS-e para não enviado. (Botão só fica ativo caso a nota consultada seja uma nota de serviço). Ticket 202402/0705.

**Totali Backoffice/Commerce Web** – Nos pedidos de reposição via Commerce Web, quando há cancelamento total ou parcial de algum item, gerava um erro no faturamento. Ticket 202312/2783.

**Totali Backoffice** – Na tela Principal >> Compras >> Distribuição >> Gerar, foram adicionadas as colunas “Entradas Pendentes”, “Saldo em Trânsito” e “Saídas Pendentes”. Ticket 202311/9968.

Totali Commerce Web – Corrigida uma inconsistência que permitia que um usuário sem a permissão para fazer conciliação de cartões tivesse acesso à tela para tal ação. Ticket 202310/9657.

**Totali Backoffice** – Correção no relatório de impressão da segunda via da venda, onde os valore dos percentuais de desconto estavam incorretos. Ticket 202310/2016.

### Release 2

**Totali Middleware Service** – Correção no processo de devolução do SAT. Ticket 202403/1587.

**Totali Middleware Service** – Parametrizada a opção de não fazer transferência automática nas devoluções de venda de uma filial diferente da filial de origem. Ticket 202311/6403.

**Totali Order Desktop –** Ajustes no cálculo do saldo para produtos que usam embalagem onde o saldo deverá ser do item unitário. Ticket 202303/0948.

**Totali Backoffice –** Melhoria nas mensagens informativas ao usuário na configuração de planos de pagamento quanto aos valores a serem inseridos na aba [Condições], opções de desconto e acréscimo. Ticket 202312/1997.

**Banco de Dados** – Alteração quanto a verificação de possíveis valores nulos nos códigos de CEP. Ticket 202310/9658.

**Totali Middleware Service** – Ajuste para não gerar transação inválida quando for utilizado um endereço apagado ou desativado na base do Commerce. Ticket 202402/4955.

### Release 1

**Banco de Dados** – Ajuste no cálculo de Giro de Estoque. Ticket 202312/3964.

**Totali Backoffice** – Aplicada uma atualização na tabela de scripts para, ao filtrar a tela de manutenção de scripts, desconsiderar scripts com erro de PK_LID que já foram aplicados na base. Ticket 202401/10766.

**Totali Config** – Correção de inconsistência que impedia o cadastro de novos subgrupos em >Produto > Classes > Subgrupos. Ticket 202401/7685.

**Middleware Service** – Retirada a validação da extensão das imagens para envio da URL à Webstore. Ticket 202401/8555.

**Banco de Dados** – Correção na integração de dados do parceiro em relação ao tipo de definido no cadastro (Cliente, Fornecedor, etc.) Ticket 202311/7236.

**Middleware Service** – Ajuste para seleção correta da tabela de preços nas operações, conforme a configuração para corrigir os dados exibidos no relatório de caixa do Totali Commerce Web. Ticket 202310/9332.

### Release 0

**Totali Commerce Web** – Alteração para permitir emitir nota de E-Commerce quando a situação for “Pagamento Pendente” e “Pagamento Efetivado”. Ticket 202307/13931.

**Totali Backoffice** – Na tela do Histórico do Cliente, feito tratamento para trazer os valores vencidos a pagar. Ticket 202312/4415.

**Totali Order Desktop** – Correção para atualizar corretamente o valor do item quando o mesmo tem acordo comercial com o cliente do DAV. 202312/2726.

**Banco de Dados** – Ajuste no metadados para permitir a seleção da opção “Dias Corridos” ou “Dias Úteis” no relatório de Giro de Estoque. Ticket 202312/4856.

**Banco de Dados** – Ajuste para considerar corretamente o CSOSN 103 através de parametrização, envolvendo Banco de Dados, WSLocal, Middleware Service e Totali PoS. Ticket 202401/5675.

**Totali Backoffice** – Corrigida uma inconsistência ao cadastrar um novo produto informando um código EAN inválido na grade do produto. Sistema alerta e permite a gravação do cadastro. Ticket 202312/2442.

**Totali Commerce Web** – Realizada a correção no processo completo de E-Commerce com ajustes em todas as etapas da situação do pedido. Ticket 202401/5393.

**Totali Sped** – Adequações do Guia Prático e a Nota Técnica 2023.001 v1.1 com vigência a partir de janeiro/2024. Ticket 202401/4766.

**Totali Backoffice** – Criadas novas permissões para faturamento de pedidos de origem de E-Commerce, Televendas e Reposição/Transferência. Ticket 202307/13931.

**Totali Commerce Web** – Criadas novas situações para o E-Commerce. Nas telas *Separação > Separação de Mercadorias* e *Separação* **>** *Imprimir Separação*, ajustado para não exibir os pedidos de E-Commerce quando a situação estiver “0 – Rejeitado”. Ticket 202308/10779.

**Integração** – Ajustado para, ao receber um pedido sem o endereço de entrega, o sistema deverá utilizar o endereço de *Faturamento* como *Endereço de Entrega*. Ticket 202308/1441.

**Totali Commerce Web** – Inclusão de um campo para mostrar nota de serviço na tela Vendas > Geração de XML e PDF. Ticket 202312/5487.

**Totali Order Desktop** – Ajuste na condição para definir a visualização do campo [Supervisor] ao finalizar o registro de um novo DAV. Ticket 2023108817.

**Totali Order Desktop** – Correção no recálculo de ST pelo endereço de DESTINO, que, quando alterava o endereço de FATURAMENTO, o sistema não recalculava. Ticket 2023123075.

**Banco de Dados** – Adicionado um campo para gravar a data de aprovação do DAV. Ticket 2023123165.

---

## **Versão 6.4**

### Release 4

**Banco de Dados** – Ajustes para melhorar a compatibilização dos dados exibidos exibidos no validador do Sped Fiscal e as informaççoes geradas pelos nosso relatórios. Ticket 202308/8474.

### Release 3

**Totali Backoffice** – Na tela do Histórico do Cliente, feito tratamento para trazer os valores vencidos a pagar. Ticket 202312/4415.

**Totali Order Desktop** – Correção para atualizar corretamente o valor do item quando o mesmo tem acordo comercial com o cliente do DAV. 202312/2726.

**Banco de Dados** – Ajuste no metadados para permitir a seleção da opção “Dias Corridos” ou “Dias Úteis” no relatório de Giro de Estoque. Ticket 202312/4856.

**Banco de Dados** – Ajuste para considerar corretamente o CSOSN 103 através de parametrização, envolvendo Banco de Dados, WSLocal, Middleware Service e Totali PoS. Ticket 202401/5675.

**Banco de Dados** – Ajuste para geração correta de boletos do Sicoob. Ticket 202312/9170.

**Totali Sped** – Adequações do Guia Prático e a Nota Técnica 2023.001 v1.1 com vigência a partir de janeiro/2024. Ticket 202401/4766.

**Totali Backoffice** – Melhoria na impressão de etiquetas para trazer corretamente a data de validade de produtos em promoção. Ticket 202311/3586.

**Totali DBExp** – Adicionadas três novas consultas para serem usadas no Totali PoS via pgAdmin para trazer informações relacionadas a itens vendidos em kits. Ticket 202312/8890.

**Totali Sped** – Ajustes no processo de preparação da base para geração do arquivo de sped para casos onde houve mudança do regime de tributação da filial. Ticket 202401/3219.

**Middleware Service** – Melhoria do processo de carga para quando o ambiente estiver mal configurado, informar uma mensagem mais amigável ao usuário. Ticket 202312/2684.

**Middleware Service** – Ajustes nos pontos de verificação de vendas com múltiplos vendedores. Ticket 202310/10809.

**Totali Backoffice** – Melhoria no cadastro de cliente quanto ao uso dos códigos não utilizados e disponíveis nas lacunas deixadas. Ticket 202311/7146.

**Banco de Dados** – Alteração para permitir mostrar no relatório de itens vendidos, o mesmo item quando faz parte de um kit e quando é vendido separadamente. Ticket 2023114454.

**Banco de Dados** – Ajuste na View de consulta da Quantidade Movimentada dos itens que estava retornando valor igual a 0 (Zero). Ticket 2023124783.

**Totali Order Desktop** – Criadas novas permissões (454 e 455), para permitir que sejam alterados os preços manualmente quando provêm de campanhas de promoção. Ticket 2023108817.

**Totali Commerce Web** – Inserido novo campo de data para poder definir um período a ser pesquisado nos relatórios de caixa. Ticket 2022089500.

**Totali Backoffice** – Correção na tela de consulta de saldo do produto ( Principal > Produtos > Saldo), onde retornava erro ao fazer consulta com data inferior à data atual. Ticket 2023117137.

**Totali Backoffice** – Ajuste na tela de cadastro de promoção para compatibilizar a descrição das colunas na opção “Gerar promoções para vários produtos”. Ticket 20231110014.

**Totali Backoffice** – Ajuste na tela de cadastro de usuários que causava lentidão e não gravação dos dados. Ticket 2023126624.

**Middleware Service** – Corrigida uma inconsistência de duplicação de produto na plataforma Webstore, quando era feita uma alteração na descrição ou no peso do produto. Ticket 202310/8063.

**Totali Backoffice** – Incluído controle para evitar configuração errada de plano de pagamento na aba [Condições]. Ticket 202310/2905.

**Totali Order Desktop** – Ajuste na condição para definir a visualização do campo [Supervisor] ao finalizar o registro de um novo DAV. Ticket 2023108817.

**Totali Order Desktop** – Correção no recálculo de ST pelo endereço de DESTINO, que, quando alterava o endereço de FATURAMENTO, o sistema não recalculava. Ticket 2023123075.

**Banco de Dados** – Adicionado um campo para gravar a data de aprovação do DAV. Ticket 2023123165.

---

### Release 2

**Middleware Service** – Inclusão de alterações para possibilitar a gravação do header dos produtos tipo KIT na base de dados. Ticket 202310/8962.

**WSLocal –** Colocado timeout mínimo de 15 minutos para várias consultas como produto, clientes, lotes, etc. para evitar falta de dados atualizados. Ticket 202311/9597.

**Middleware Service** – Ajuste no arredondamento para duas casas decimais no preço de venda para integração com a Web Store. Ticket 202311/2859.

**Middleware Service** – Inclusão de alterações para possibilitar a gravação da descrição do produto (header) quando é do tipo “kit” na base de dados. Anteriormente, gravava somente os produtos que compunham o kit. Ticket 202310/8962.

**Totali Backoffice** – Ajuste do Cadastro de Produtos de uma inconsistência na inclusão de um novo item de grade.. Ticket 202312/2418.

---

### Release 1

**Integração Web Store** – Ajuste na integração com a Web Store para corrigir a interpretação correta de caracteres especiais na descrição da aba E-Commerce do cadastro de produtos. Ticket: 202310/8058.

**Integração Web Store** – Ajuste na integração com a Web Store para enviar corretamente as alterações de peso dos itens. Ticket: 202310/8063.

**Integração Web Store** – Inclusão do Preço Custo para envio a API WebStore. Ticket 202311/2876.

**Banco de Dados** – Alteração na View TV_FPV_INT para correto tratamento do PIS e COFINS sobre a venda. Ticket: 202310/6145.

**Banco de Dados** – Criação de View para mostrar eventuais saltos nas numerações de notas nos últimos 365 dias. Ticket: 202306/2794.

**Banco de Dados** – Adicionada uma condição para não exibir na descrição o texto NAO USA em NF-e, quando retornado na Divisão/Subdivisão do cadastro de produtos. Ticket 202310/10805.

**Banco de Dados** – Correção no processo de integração de produtos que forçava o CODMAT a ficar zerado. Ticket: 202311/5569.

**Middleware Service** – Ajuste para melhorar a performance no consumo de memória para evitar sobrecarga e travamentos. Ticket 202310/6089.

**Middleware Service** – Ajuste para evitar duplicação de endereço através da validação dos endereços já inseridos. Ticket 202308/0943.

**Middleware Service** – Ajuste para permitir realizar vendas a clientes vinculados, caso o cliente origem da nota não tenha documento válido informado. Ticket 202301/3376.

**Backoffice** – Adicionada a possibilidade de replicar dados na tela Formação de preço pelo custo. Ticket 202205/3029.

**Backoffice** – Ajuste para não alterar o percentual de MVA quando a referência de grade for alterada no cadastro de produtos. Ticket 202308/10452.

**Backoffice** – Ajuste na aplicação de Papel no cadastro de usuário para não solicitar configurações de conta para diferenças financeiras. Ticket 202310/7279.

**Backoffice** – Modificado para multi seleção as classes de produtos nas telas de Sugestão de Distribuição, Sugestão de Pedido de Compra, Sugestão de Cotação e Sugestão de Pedido de Reposição. Ticket 202311/2771.

**Order Desktop** – Ajuste para impedir que o usuário altere o valor do item quando o plano de pagamento está configurado para não aceitar alterações. Ticket 202309/5956.

**Order Desktop** – Ajustes para validar o saldo quando item possuir / for kit de produtos. Ticket: 202309/4643.

**Commerce Web** – Ajuste para permitir devolução com valor parcial do frete. Ticket: 202301/14631.

---

### Release 0

Totali Backoffice – Em Manutenção de Notas, aba Doc. Eletrônico, foi criado um campo para mostrar a rejeição da Sefaz, nas notas com essa condição. Criada também a replicação da guarda para a base do Commerce, na tabela TT_GUARDA

Totali Order Web – Parametrizada a opção para imprimir automaticamente um Pedido/DAV em impressora Não Fiscal, que visa atender segmentos como bares, cafeterias e afins. Consulte o documento para mais informações:

<https://docs.datainfo.inf.br/totali-order-web-imprimir-dav-pre-venda-automaticamente-em-impressora-nao-fiscal>

Totali Order Desktop – Parametrizada para sempre realizar a reserva dos itens do DAV quando a opção “Televendas” estiver marcada. Consulte o documento para mais informações:

<https://docs.datainfo.inf.br/totali-order-sempre-realizar-a-reserva-dos-itens-do-dav-quando-opcao-televendas-estiver-habilitada>
