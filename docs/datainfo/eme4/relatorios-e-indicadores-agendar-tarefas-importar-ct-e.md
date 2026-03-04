---
title: EME4 – Relatórios e Indicadores – Agendar Tarefas – Importar
  CT-e
date: '2019-04-18'
description: EME4 – Versão 04.03.00 | Tarefa agendada para importação de Conhecimentos
  de Transportes Eletrônicos (CTes).
categories:
- EME4
- Integração Externa
tags:
- CTes
- Importações
slug: relatorios-e-indicadores-agendar-tarefas-importar-ct-e
featured_image: ''
---

**EME4 – Versão 04.03.00**| Tarefa agendada para importação de **Conhecimentos de Transportes Eletrônicos** (CTes).

# **Utilização**

## **Agendar Tarefas**

Relatórios e Indicadores > Agendar Tarefas

| Esta rotina chama a execução da tela [ ***Integração Externa > Importação CT-e > Importar Conhecimento Transp. Eletrônico (Despesa)***].

| Após  execução, os documentos serão gravados em [ ***Financeiro > Despesas > Fornecedores > Registrar Documentos Fiscais***].

***Caminho:*** caminho da pasta onde serão depositados os xmls de CT-e;

***Tipo de Documento:***escolher um tipo de documento onde o padrão do documento seja [***Documento Despesa Fiscal*** ];

***Data:***informar a data de entrada, deve ser escolhido a data de forma dinâmica, clicando no [***?*** ], no exemplo abaixo, coloquei atual, ou seja, sempre irá assumir a data em que executada a tarefa;

**E-mail envio dos erros**: para qual e-mail deve ser enviado em caso de erro na importação.

![](/images/2019/04/importa_conhe_frete-1.png)

| Na pasta dos xmls será gerado um **arquivo de log** contendo informações da importação, por exemplo [ LogErroImpAAAAMMDD.txt].

| É necessário fixar o **centro de custo** no tipo de documento.
