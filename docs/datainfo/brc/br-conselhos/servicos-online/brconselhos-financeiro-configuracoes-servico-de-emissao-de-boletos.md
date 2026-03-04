---
title: BRConselhos – Financeiro – Configurações Serviço de Emissão de
  Boletos
date: '2024-03-27'
description: Descrição O serviço online de emissão de boletos para os inscritos, possui
  recursos de configurações que permite exibir os débitos dos inscritos para que este
  consiga emitir boletos ou imprimir uma segunda via.   Parâmetros Link do Serviço
  Online de Emissão de Boletos Configure o link do serviço. Esse link pode ser chamado
  por algum … Ler mais
categories:
- BR Conselhos
- Gestão de Sessão
- Serviços Online
tags:
- Emissão boletos
- Serviços Online
slug: brconselhos-financeiro-configuracoes-servico-de-emissao-de-boletos
featured_image: ''
---

## **Descrição**

O serviço online de emissão de boletos para os inscritos, possui recursos de configurações que permite exibir os débitos dos inscritos para que este consiga emitir boletos ou imprimir uma segunda via.

## **Parâmetros**

### **Link do Serviço Online de Emissão de Boletos**

Configure o link do serviço. Esse link pode ser chamado por algum menu de serviço de emissão de boletos no próprio site do conselho.

Com acesso administrador do sistema, acesse **Interno **, seguido de** Links para acesso externo**, é necessário criar um link externo de emissão de boletos.

![](/images/2024/03/2024-03-27_13h55_19-1.png)

### **Parametrização de Acesso à Tela de Boleto**

Em Interno > Parâmetros > Financeiro > Parâmetros do módulo financeiro > Parâmetro Permitir Somente Inscritos: Este parâmetro define quem pode acessar a tela de emissão de boletos:

Valor Marcado (Padrão): Apenas usuários com inscrição poderão acessar a tela.
Valor Desmarcado: Qualquer usuário poderá acessar a tela e emitir boletos, sem a necessidade de inscrição, mas respeitando as validações de vinculação de pessoa e débitos.

![](/images/2024/03/2025-01-27_13h50_16-2.png)

### **Configurações da Tela de Acesso ao Serviço**

Ao clicar no link do serviço de emissão de boletos, o sistema exibe a tela de acesso abaixo, algumas configurações nessa tela são possíveis.

![](/images/2024/03/2024-03-27_10h29_56.png)

Com acesso de administrador do sistema, acesse o modulo **Interno **, em** Parâmetros **, clique na guia** Cadastro **, seguido de** Parâmetros Gerais do Cadastro **, na Guia** Serviços Online**.

![](/images/2024/03/2024-03-27_14h56_29.png)

Nessa tela 2 parâmetros se aplicam a tela de acesso do serviço de emissão de boletos:

**Tipo de acesso aos serviços online**: Define as informações solicitadas na tela de acesso.  No caso da imagem, solicita o tipo de inscrição e CPF/CNPJ;

**Tipo de CAPTCHA**: Permite configurar qual a versão do CAPTCHA da Google que será exibido na tela de acesso. * Para a V2 e V3 do CAPTCHA da Google é necessário gerar um chave vinculado a uma conta Google;

### **Configurações da Tela de Exibição dos Títulos**

No modulo **Interno **, em** Parâmetros **, clique na guia** Posição Financeira **, seguido de** Parâmetros da pesquisa de posição financeira **, na tela que se abre, o sistema permite algumas configurações no agrupamento de** Configurações na tela de Emissão de Boletos Site**:

![](/images/2024/03/2024-03-27_15h25_27.png)

Segue abaixo detalhes das principais configurações de exibição dos débitos no serviço de emissão de boletos:

**Campos da grid**: Selecione as informações dos débitos, que serão exibidos no formato de coluna no serviço de emissão de boletos;

**Situações**: Exibe apenas débitos que estão na situação selecionada;

**Complemento Situação**: Exibe apenas débitos que estão no complemento situação selecionado, caso não tenha nada selecionado, nenhum filtro por complemento será aplicado;

**Tipo Lançamento**: Selecione os tipos de débitos que serão exibidos;

**Vencimento mínimo (em dias)**: Utilizado na emissão de segunda via de um título vencido, valores em dias corridos. Ex: Caso informado 1 dia, sistema não vai permitir o inscrito emitir uma segunda via hoje com vencimento hoje, apenas com vencimento a partir de amanhã, sendo 1 dia corrido;

**Vencimento máximo (em dias)**: Utilizado na emissão de segunda via de um título vencido, valores em dias corridos. Ex: Caso informado 5 dias, sistema vai permitir que o inscrito emita a segunda via, informando um vencimento de no máximo 5 dias corridos, sendo o dia seguinte da emissão, o primeiro dia corrido;

**Esconder geração boleto único**: Quando marcado, esconde o botão Emissão de Boletos, que permite emissões unificadas;

**Data de Disponibilização da Anuidade**: Exibe débitos do ano corrente apenas a partir da fata informada.

**Apenas ano corrente**: Quando marcado, exibe apenas débitos do ano corrente;

**Ano Inicial**: Exibe débitos a partir do ano informado;

**Ano Final**: Exibe débitos até o ano informado;

### **Configurações de Bloqueio de Títulos**

Para mais informações de configurações de bloqueio de emissão de boletos, consulte o artigo a seguir:

> [BRConselhos – Financeiro – Bloqueio de Títulos na Emissão de Boletos](/blog/brc/br-conselhos/servicos-online/brconselhos-financeiro-bloqueio-de-titulos-na-emissao-de-boletos.md)

## **Passo a passo**

O inscrito acessa o serviço de Emissão de Boletos, informando os dados solicitados na tela e clicando no botão **Entrar**

![](/images/2024/03/2024-03-27_10h29_56.png)

Na tela que se abre são exibidos os boletos do inscrito cujo os dados foram informados na tele de acesso ao serviços de emissão de boletos. A exibição dos títulos pode ter algumas configurações do que pode ser exibido ou não, de acordo com as configurações aplicadas no tópico de parâmetros.

![](/images/2024/03/2024-03-27_15h31_00.png)

Clique no ícone ![](/images/2024/03/Screenshot_3.png)para emitir o boleto.

Clique para imprimir o boleto de um título vencido e ajuste a data de vencimento para emitir uma segunda via. * Sistema vai atualizar o valor do título, aplicando multa, juros e mora ou outras correções configuradas pelo conselho.

![](/images/2024/03/2024-03-27_15h42_58.png)

Selecione mais de um título, seguido do botão **Emissão de Boletos**, para fazer uma emissão unificada.

![](/images/2024/03/2024-03-27_15h56_17.png)

## **Informações Adicionais**

* Obs.: este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
