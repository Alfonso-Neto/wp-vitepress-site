---
title: BR Conselhos – Financeiro – Integração de Recebimentos com a operadora
  SelfPay
date: '2022-10-16'
description: Integração de Recebimentos com a operadora SelfPay
categories:
- _Índice Documentação
- BR Conselhos
- BRC
- Financeiro
- Qualidade
- Versão 03
tags: []
slug: br-conselhos-financeiro-integracao-de-recebimentos-com-a-operadora-selfpay
featured_image: ''
---

**Integração de Recebimentos com a operadora SelfPay**

**Introdução**
A integração com o sistema de pagamentos **SelfPay** permitirá ao sistema BR Conselhos realizar
recebimentos por meio da integração com máquinas de cartão.
A princípio esta integração somente está disponível para máquinas de cartão da
empresa **SelfPay.**

**Parâmetros**
Para realizar a ativação da integração com as máquinas de cartão **SelfPay**, será necessário
realizar algumas configurações no sistema.
**1 – Cadastro da Operadora**
Acessar o cadastro de operadoras no seguinte local do sistema:
Caminho:

**Interno >> Parâmetros >> Financeiro >> Parâmetro do Módulo Financeiro >>**
**Integração Cartão >> Novo**

[![](/images/2022/10/2022-10-16_20h27_23.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h27_23.png)

**Na tela de configuração da prestadora informar os campos:**

**Prestadora:** SelfPay
**Ativo:** Sim
**Tipo de Integração:** POS
**Logo Prestadora:** Inserir Imagem Prestadora

[![](/images/2022/10/2022-10-16_20h31_23.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h31_23.png)

**2 – Cadastro das Maquinas de Cartão**
Após salvar o cadastro da prestadora será habilitada a coleção **“Máquinas de Cartão”**, onde
deverão ser cadastradas as maquinas que o cliente deseja utilizar.
Para que seja possível utilizar a integração, é necessário ter pelo menos 1(uma) máquina de
cartões cadastrada.

Selecionar a opção **Novo** para cadastrar uma máquina de cartões no sistema

[![](/images/2022/10/2022-10-16_20h39_34.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h39_34.png)

**Informar os campos:**

**Descrição:** Máquina 1 (Aqui pode ser informado o nome que desejar.)
**Numero POS:** Informar o numero POS da máquina que está sendo cadastrada.
**Nota:** O número POS pode ser encontrado impresso na máquina de cartões. Esta numeração é
unica para cada máquina e é ela que irá identificar a máquina para a qual serão enviadas as
informações para pagamento.

[![](/images/2022/10/2022-10-16_20h41_09.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h41_09.png)

**Podem ser cadastradas quantas máquinas de cartão forem necessárias.**

[![](/images/2022/10/2022-10-16_20h42_19.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h42_19.png)

**Configuração da Forma de Liquidação**
Durante o recebimento de títulos pelo sistema BR Conselhos, para que seja possível realizar o
recebimento pela máquina de cartões, é necessário informar uma forma de liquidação que possua
integração com o cadastro da operadora.
**Configurar a forma de liquidação conforme abaixo:**
**Caminho: Financeiro >> Cadastros Básicos >> Formas Liquidação**

[![](/images/2022/10/2022-10-16_20h43_55.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h43_55.png)

No cadastro de Formas de liquidação, marcar o campo **“Utiliza Integração com Máquina de**
**Cartão”**

[![](/images/2022/10/2022-10-16_20h45_00.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h45_00.png)

• No cadastro de Formas de Liquidação, há também o parâmetro **“Parcelar”** que irá
determinar se o recebimento permitirá ou não parcelamento.
**Parcelar = Não**

[![](/images/2022/10/2022-10-16_20h46_32.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h46_32.png)

• Nesse caso, o campo referente ao número de parcelas da tela de recebimento ficará
desabilitado e preenchido com a quantidade de parcelas = **1**
Tela de Recebimento

[![](/images/2022/10/2022-10-16_20h47_36.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h47_36.png)

**Parcelar = Automático**
• Nesse caso, o campo referente ao número de parcelas permitirá informar a quantidade de
parcelas desejada, sendo que este campo somente irá aceitar valores dentro da
quantidade mínima e máxima de parcelas.

[![](/images/2022/10/2022-10-16_20h49_17.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h49_17.png)

**Tela de Recebimento**

[![](/images/2022/10/2022-10-16_20h50_11.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h50_11.png)

**Tipo de Compensação**

**Este parâmetro deve seguir as seguintes configurações:**
• **Tipo de compensação:** Dias corridos
• **Dias:** 30
• **Antecipar/Adiar:** Permanecer na data sugerida
• **Gerar movimento por parcela:** Marcado

[![](/images/2022/10/2022-10-16_20h52_12.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h52_12.png)

Esta parametrização atenderá a necessidade do cliente. Como regra, o sistema lançará as datas
de compensação, disponibilidade e conforme parcelamento:
**Débito:**
**• Data de compensação:** Será lançada a data da transação.
**• Data de Disponibilidade:** Será lançado 1 dia à data da transação.
**Exemplo**
**Liquidação:**

[![](/images/2022/10/2022-10-16_20h53_35.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h53_35.png)

**Movimento:**

[![](/images/2022/10/2022-10-16_20h54_27.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h54_27.png)

**Crédito:**
• **Data de compensação:** Será lançada a data da transação.
• **Data de Disponibilidade:** Será lançado 1 dia à data da transação mais 30 dias, e nas
parcelas seguintes, serão lançados apenas 30 dias.
**Exemplo**
**Liquidação:**

[![](/images/2022/10/2022-10-16_20h57_20.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h57_20.png)

[![](/images/2022/10/2022-10-16_20h58_05.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h58_05.png)

**Os demais parâmetros das formas de liquidação não sofreram alterações.**
**Realizar Recebimento**
Para realizar recebimentos utilizando a integração com a máquina de cartões, deve-se acessar a
tela de recebimentos do sistema:
**Caminho: Financeiro >> Posição Financeira (Selecionar um ou mais registros) >> Recebimentos**

[![](/images/2022/10/2022-10-16_20h59_25-1.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h59_25-1.png)

**Realizar o procedimento conforme abaixo:**
• Informar a forma de liquidação configurada para integração com a maquina de cartões;
• Selecionar a maquina de cartões desejada;
• Informar o Tipo de Pagamento (Débito ou Crédito);
• Informar a quantidade de parcelas (Caso a forma de liquidação permita parcelamento).

**Informar a quantidade de parcelas**
Após informados todos os campos, selecionar a opção **Adicionar** para incluir o recebimento na
lista de registros que serão processados

[![](/images/2022/10/2022-10-16_21h03_35.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h03_35.png)

**Selecionar a opção Pagamento Máquina de Cartão**
Esta etapa irá enviar os dados do pagamento para o servidor da **SelfPay** responsável pela
integração e após isso os dados serão sincronizados com a máquina de cartão

[![](/images/2022/10/2022-10-16_21h04_37.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h04_37.png)

Após esta etapa, realizar o procedimento abaixo na máquina de cartões.
Selecionar a opção **Apps**

Imagens dos pagamentos realizados:

[![](/images/2022/10/2022-10-16_21h06_03.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h06_03.png)

**Selecionar a opção Integração**

[![](/images/2022/10/2022-10-16_21h06_55.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h06_55.png)

Selecionar a opção **Buscar Venda**

[![](/images/2022/10/2022-10-16_21h08_27.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h08_27.png)

**Inserir o cartão**

[![](/images/2022/10/2022-10-16_21h09_34.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h09_34.png)

**Confirmar a transação**

[![](/images/2022/10/2022-10-16_21h10_31.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h10_31.png)

**Emissão do Comprovante (Aprovação)**

[![](/images/2022/10/2022-10-16_21h11_35.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h11_35.png)

**Importante:**
Após realizada a operação na máquina de cartões e a emissão do comprovante(Aprovação),
deve-se confirmar o recebimento no sistema selecionando a opção **Salvar e Fechar.**

**Abaixo, segue o procedimento completo via sistema**

[![](/images/2022/10/2022-10-16_21h13_00.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h13_00.png)

Após este processo o sistema executará o agendamento **Consulta de retornos de pagamentos**
**com cartão.**

[![](/images/2022/10/2022-10-16_21h14_08.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h14_08.png)

Este agendamento é responsável por capturar na base do **SelfPay** as informações referentes ao
processo desta transação, por exemplo ‘Resultado da Transação’, ‘Bandeira do cartão’, ‘Código
autorização’, ‘Taxa do cartão’ e ‘Número sequencial único (NSU)’.

[![](/images/2022/10/2022-10-16_21h15_09.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_21h15_09.png)

• Em caso de dúvidas sobre a funcionalidade apresentada, favor entrar em contato com
nossa central de atendimento.
