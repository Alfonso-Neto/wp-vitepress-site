---
title: Atualizar o vínculo entre RT e PJ após a anuidade, incluindo a taxa anual de
  ART. [Módulo Financeiro]
date: '2024-02-27'
description: Funcionalidade disponível a partir da versão 03.39.00.
categories:
- BR Conselhos
- BRC
- Financeiro
tags:
- Vínculo Profissional
slug: filtro-para-recem-formado-na-tela-de-geracao-de-anuidade-modulo-cadastros
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.39.00.**

#### **Descrição**

Preencher o vínculo entre o Responsável Técnico (RT) com a Taxa de ART anual, nos casos de empresas que não possuíam um RT ativo durante a geração das taxas, para viabilizar a posterior geração do documento de ART.

#### **Parâmetros**

Para vincular o profissional ao título a receber após a geração do mesmo, é necessário:

1. No cadastro dos tipos de lançamento, garantir que o campo Tipo esteja configurado como ‘Taxa de ART Anual’.

***1º**parâmetro***

Acesse o módulo ‘**Financeiro**‘ > na página ‘**Tipos de lançamento**‘ > Selecione o tipo de lançamento que foi parametrizado anteriormente > no campo ‘**Tipo**’ deve estar como ‘**Taxa de ART Anual**’.

![](/images/2024/02/2024-02-27_09h38_32.png)

#### **Passo a passo**

Acesse o módulo ‘**Cadastros**‘ > página ‘**Cadastro de PF e PJ**‘ > na aba ‘**Pessoas Jurídicas**‘ > selecione uma pessoa jurídica > na coleção ‘**Vínculos Profissionais**‘ verifique que não há nenhum registro de responsável técnico para a Pessoa Jurídica.

![](/images/2024/02/2024-02-08_16h14_53-1.png)

Acesse o módulo ‘**Financeiro**‘ > página ‘**Contas a receber**‘.

![](/images/2024/02/2024-02-08_16h35_04.png)

Verifique uma empresa que tenha taxa de ART anual mas não tenha um responsável técnico vigente cadastrado.

![](/images/2024/02/2024-02-27_10h27_16.png)

No módulo ‘**Cadastros**‘ > página ‘**Cadastro de PF e PJ**‘ > na aba ‘**Pessoas Jurídicas**‘ ou na aba ‘**Pessoas Físicas**‘> selecione a pessoa (no nosso exemplo é a ‘EMPRESA S/A’) > coleção ‘**Vínculo Profissional**‘ > adicione um registro de responsável técnico para a Pessoa Jurídica.

![](/images/2024/02/2024-02-27_10h35_44.png)

Ao salvar será apresentada mensagem informativa, onde o responsável técnico será vinculado às taxas.

![](/images/2024/02/2024-02-27_10h39_18.png)

Consultando o título a receber, apresenta o Vínculo do profissional.

![](/images/2024/02/2024-02-27_10h43_28-1.png)

**Observação:** A taxa de ART é anual, se tiver mais de uma taxa para o mesmo ano, para a mesma pessoa. E quando cadastrar um responsável técnico não vai vincular o RT em nenhum dos títulos e vai apresentar a mensagem que NÃO será vinculado.

![](/images/2024/02/2024-02-27_10h05_50-1.png)

#### **Vídeo demonstrativo**

>-->
[<https://docs.datainfo.inf.br/wp-content/uploads/2024/02/2024-02-27_10h54_23.mp4>](https://docs.datainfo.inf.br/wp-content/uploads/2024/02/2024-02-27_10h54_23.mp4?_=1)

* Obs.: este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
