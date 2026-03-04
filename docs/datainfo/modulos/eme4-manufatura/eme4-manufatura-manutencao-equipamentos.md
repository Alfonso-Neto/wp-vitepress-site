---
title: EME4 – Manufatura – Manutenção Equipamentos
date: '2024-04-02'
description: 'Parâmetros de Manutenção  Campos:    Código  – Código sequencial
  do cadastro de parâmetros de manutenção realizado.    Filial Padrão/Filial Única
  –  Define a filial padrão para a geração de movimentos de produtos de manutenção,
  bem como se irá operar com uma filial única para fins de cadastros e movimentações.  
   Utiliza Tipo Intervenção –  Define se a informação … Ler mais'
categories:
- EME4
- EME4 Manufatura
tags: []
slug: eme4-manufatura-manutencao-equipamentos
featured_image: ''
---

## Parâmetros de Manutenção

Campos:  

- **Código**  – Código sequencial do cadastro de parâmetros de manutenção realizado.
- **Filial Padrão/Filial Única** –  Define a filial padrão para a geração de movimentos de produtos de manutenção, bem como se irá operar com uma filial única para fins de cadastros e movimentações.
- **Utiliza Tipo Intervenção** –  Define se a informação do Tipo de Intervenção será obrigatória no momento da requisição de materiais de manutenção.
- **Equip x Recurso** – Define se o relacionamento entre Equipamento e Recurso produtivo será obrigatório e validado no momento da requisição de materiais de manutenção.
- Valida Produto x Equipamento – Define se o relacionamento entre Equipamento e Produto de Manutenção será obrigatório e validado no momento da requisição de materiais de manutenção.
- **Data Atualização / Hora Atualização / Usuário Atualização**  – Auditoria e rastreabilidade das alterações realizadas na parametrização de Custos.

## **Tipos de Intervenção**

O tipo de intervenção define a natureza da atividade realizada pela Manutenção no equipamento / recurso produtivo, tais como *lubrificação*, *regulagem*, *limpeza*, *troca de filtros*, *retrofit* etc. Observar que cada cliente irá cadastrar uma lista particular de tipos de intervenção conforme as particularidades de seus processos e equipamentos produtivos. 

- **Código da Intervenção –**Define o código do tipo de intervenção selecionado.
- **Descrição da Intervenção –** Define a descrição do tipo de intervenção selecionado.
- **Data Inicial Validade / Data Final Validade –** Definem as datas inicial e final do período de validade do tipo de intervenção selecionado.

![](/images/2024/04/ManutencaoIntervencoes.png)

## **Equipamento x Recurso x Centro de Custo x Filial**

A interface para o cadastramento dos vínculos dos Equipamentos irá se relacionar com os cadastros previamente descritos nos documentos a seguir: 

 

- Cadastro de Filial (ver documento SDV 1 – Cadastros Globais)
- Cadastro de Centro de Custo (ver documento SDV 6 – Custos)
- Cadastro de Recursos (ver documento SDV 2 – Engenharia)

 **Campos:**

  

- **Equipamento / Descrição** – Define o código e descrição do equipamento selecionado.
- **Situação** – Define a situação do equipamento selecionado, com as seguintes opções:
  - Ativo
  - Inativo
  - Baixado
- **Equipamento produtivo** – Define se o equipamento está relacionado diretamente à atividade produtiva da Manufatura, ou se é um equipamento de apoio / indireto a produção.
- **Tipo Equipto** – Determina a natureza do equipamento, considerando um cadastro simples de código e descrição a ser criado. Exemplos: CLP, Máquina Operatriz, Empilhadeiras, Tornos, Centro de Usinagem, injetoras etc.
- **Narrativa** – Permite informar uma narrativa do equipamento selecionado.
- **Data Aquisição / Data Ativação** – Informação das datas de aquisição e ativação do equipamento selecionado.
- **Fabricante** – Determina o fabricante do equipamento selecionado.
- **Empresa / Filial**  – Determinam a que empresa e filial pertence o equipamento selecionado.
- **Recurso Produção / Descrição do Recurso** – Determina a que Recurso produtivo se refere o equipamento selecionado. Observar que um único Recurso produtivo poderá ser composto por vários equipamentos. Todos os demais atributos a seguir serão carregados do cadastro de Recurso podendo ser alterados para o equipamento selecionado
- **Data Início Recurso / Data Fim Recurso –** Determinam as datas de início e fim da validade do Recurso.
- Linha – Define a linha de produção a que pertence o equipamento de produção.
- Calendário – Informar o código do calendário válido para o equipamento. A função do calendário irá informar os diferentes períodos diários, bem como qualificar cada período como dia útil, descanso, feriado ou férias coletivas.
- Centro Custo – É a classificação contábil, representada por um código, que reúne os custos de uma área, departamento ou seção. Nos cadastros globais serão indicados os centros de custos produtivos da empresa, com a finalidade de efetuar a apropriação dos custos, devendo vincular a uma filial específica e aos recursos de produção que participam do centro de custo.
