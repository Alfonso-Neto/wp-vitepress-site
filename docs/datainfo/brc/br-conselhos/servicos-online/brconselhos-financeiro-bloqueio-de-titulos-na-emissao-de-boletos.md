---
title: BRConselhos – Financeiro – Bloqueio de Títulos na Emissão de Boletos
date: '2024-03-27'
description: Descrição No serviço online de emissão de boletos para os inscritos,
  possuí recurso que permite bloquear a emissão dos boletos de débitos que atendem
  à alguma condição previamente configurada e exibe mensagem de orientação para o
  inscrito. O recurso pode ser utilizado. por exemplo, para exibir para os títulos
  que estão em dívida ativa, porém, … Ler mais
categories:
- Financeiro
- Sem categoria
- Serviços Online
tags:
- Boletos
- Emissão boletos
slug: brconselhos-financeiro-bloqueio-de-titulos-na-emissao-de-boletos
featured_image: ''
---

## **Descrição**

No serviço online de emissão de boletos para os inscritos, possuí recurso que permite bloquear a emissão dos boletos de débitos que atendem à alguma condição previamente configurada e exibe mensagem de orientação para o inscrito. O recurso pode ser utilizado. por exemplo, para exibir para os títulos que estão em dívida ativa, porém, não permitindo gerar/baixar o boleto. Também pode ser utilizado para bloquear a baixa individual de boletos de títulos de emissão conjunta, como por exemplo, a emissão conjunta de anuidades com multa eleitoral, onde a emissão da multa eleitoral, por ter um valor muito baixo, é feito em conjunto com a anuidade.

Além da emissão de boletos pelo próprio inscrito, pelos serviços online de emissão de boletos, o recurso também pode ser aplicado a baixas manuais feitas pelos atendentes do conselho. Na sequência, veremos os parâmetros necessários.

## **Parâmetros**

### **Configuração de Bloqueio de Emissão de Boleto**

#### **Bloqueio de Título**

Com acesso de administrador do sistema, acesse o modulo **Interno **, em** Parâmetros **, clique na guia** Financeiro **, seguido de** Parâmetros do módulo financeiro **, por fim na opção** Bloqueio de títulos **, clique no em um registro para editar as configurações de bloqueio ou no botão** Novo** para incluir nova configuração de bloqueio.

![](/images/2024/03/2024-03-27_11h04_26.png)

Ao clicar em um registro ou botão **Novo**, abre a tela onde são realizadas as configurações de bloqueio.

![](/images/2024/03/2024-03-27_11h32_40.png)

**Tipo de bloqueio**: Selecione se a configuração tem a finalidade de bloqueio de títulos ou títulos agrupados;

**Situação**: Situação dos títulos que terão bloqueio de emissão de boleto;

**Complemento**: Complemento dos títulos que terão bloqueio de emissão de boleto;

**Fase**: Fase dos títulos que terão bloqueio de emissão de boleto; * débitos desses títulos precisam estar inscritos em um processo de dívida ativa par esse filtro ser efetivo.

**Local**: Informe o local que o bloqueio será aplicado, se nos serviços online de emissão de boletos, se na baixa manual ou ambos;

**PermiteRenegociação**: Se permite renegociar os débitos dessa configuração de bloqueio no serviço de renegociação online;

**Mensagemdebloqueio**: Mensagem que será exibida para o usuário no momento do bloqueio;

#### **Bloqueio Individual de Título de Emissão Conjunta**

![](/images/2024/03/2024-03-27_11h40_47.png)

**Tipo de bloqueio**: Selecione se a configuração tem a finalidade de bloqueio de títulos ou títulos agrupados;

**Situação**: Situação dos títulos que terão bloqueio de emissão de boleto;

**Tipo de lançamento**: Informe os tipos de débitos que não poderão ser emitidos de forma individual.

**Mensagemdebloqueio**: Mensagem que será exibida para o usuário no momento do bloqueio;

## **Passo a passo**

O inscrito acessa o serviço de Emissão de Boletos, informando os dados solicitados na tela e clicando no botão **Entrar**

![](/images/2024/03/2024-03-27_10h29_56.png)

Na tela que se abre são exibidos os boletos do inscrito cujo os dados foram informados na tele de acesso ao serviços de emissão de boletos. A exibição dos títulos pode ter algumas configurações do que pode ser exibido ou não, veja o tópico de informações adicionais para mais informações.

### **Comportamento das Configuração de Bloqueio**

#### **Bloqueio de Título**

Ao tentar emitir o boleto de um título com o bloqueio de emissão, o sistema vai exibir a mensagem configurada.

![](/images/2024/03/2024-03-27_12h25_25.png)

#### **Bloqueio Individual de Título de Emissão Conjunta**

Ao tentar emitir o boleto em um dos tipos de débitos com a configuração de bloqueio de emissão conjunta, o sistema vai exibir a mensagem configurada.

![](/images/2024/03/2024-03-27_12h29_50.png)

Porém, nesse tipo de bloqueio, ao selecionar todos os tipos de débito, que seja do mesmo ano, dos tipos que compõem o bloqueio de emissão conjunta, o sistema permite gerar um boleto único pelo botão **Emissão de Boletos**.

![](/images/2024/03/2024-03-27_12h35_33.png)

No nosso caso, os tipos de débito da emissão conjunta são a **Anuidade PF** e a **Multa Eleitoral** do ano **2024 **. Ajuste a** Data para pagamento** caso necessário.

## **Informações Adicionais**

### Configurações do Serviço Online de Emissão de Boletos

Para mais informações de configurações do serviço online de emissão de boletos, consulte o artigo a seguir:

> [BRConselhos – Financeiro – Configurações Serviço de Emissão de Boletos](/blog/brc/br-conselhos/servicos-online/brconselhos-financeiro-configuracoes-servico-de-emissao-de-boletos.md)

* Obs.: este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
