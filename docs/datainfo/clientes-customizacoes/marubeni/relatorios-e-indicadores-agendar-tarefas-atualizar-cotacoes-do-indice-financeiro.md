---
title: EME4 – Relatórios e Indicadores – Agendar Tarefas – Atualizar Cotações
  do Índice Financeiro
date: '2021-06-21'
description: EME4 – Versão 05.08.00 | Importação de cotações de dólar através
  de arquivo .csv e tarefas agendadas.
categories:
- EME4
- Marubeni
tags:
- AgendadorTarefas
- Dólar
- ÍndicesFinanceiros
- TarefasAgendadas
slug: relatorios-e-indicadores-agendar-tarefas-atualizar-cotacoes-do-indice-financeiro
featured_image: ''
---

**EME4 – Versão 05.08.00**| Importação de **cotações de dólar** através de arquivo .csv e tarefas agendadas.

# **Configuração**

## **Leiaute do Arquivo de Importação**

O leiaute do arquivo de importação de cotações de dólar deve possuir as seguintes informações separadas por “;” (ponto e vírgula):

Símbolo_Moeda;Nome_Moeda;Data_Cotação;Hora_Cotação;Valor_Cotação_Compra;Valor_Cotação_Venda;

Exemplo:

US$;DOLAR;01/06/2021;08:00:00;5,1630;5,1636;
US$;DOLAR;02/06/2021;08:00:00;5,1140;5,1147;
US$;DOLAR;04/06/2021;08:00:00;5,0661;5,0666;
US$;DOLAR;07/06/2021;08:00:00;5,0492;5,0498;
US$;DOLAR;08/06/2021;08:00:00;5,0483;5,0489;
US$;DOLAR;09/06/2021;08:00:00;5,0527;5,0533;
US$;DOLAR;10/06/2021;08:00:00;5,0629;5,0635;
US$;DOLAR;11/06/2021;08:00:00;5,1184;5,1190;
US$;DOLAR;14/06/2021;08:00:00;5,0701;5,0707;
US$;DOLAR;15/06/2021;08:00:00;5,0868;5,0874;

| O arquivo deve ter, obrigatoriamente, extensão **csv**.

## **Agendar Tarefas**

Relatórios e Indicadores > Agendar Tarefas

Clicar em [ **+** ] para incluir tarefa agendada.

Informar [ ***Nome*** ] e as demais informações caso sejam necessárias.

Na aba [ ***Método***], selecionar [***Método***] =**Atualizar Cotações do Índice Financeiro**.

Na aba [ ***Parâmetros***] selecionar [***Índice Financeiro***] =**Dólar** e [***Tipo Moeda***] =**Dólar Compra**.

Informar [ ***Diretório***] (pasta onde está o arquivo csv a ser importado) e [***Importação por disponibilização de arquivos na pasta (Layout Padrão)***] =**Sim** e [***Confirmar*** ].

![](/images/2021/06/TarefasAgendadas_ImportacaoporArquivo-1.png)

| Parâmetro [ ***Importação por disponibilização de arquivos na pasta (Layout Padrão)***] exige a publicação do módulo** M3ConfiguracoesGenerico**.

A tarefa agendada, ao ser executada, localizará o arquivo de cotações de dólar no [ ***Diretório*** ] informado e fará a importação das informações.

# **Utilização**

## **Índices Financeiros**

Elementos Fundamentais > Financeiros > Índices Financeiros

Após a execução da tarefa agendada e [ ***Método***] =**Atualizar Cotações do Índice Financeiro** as informações estarão disponíveis para consulta e utilização no sistema.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/TarefasAgendadas_ImportacaoporArquivo3.png)

| O arquivo de importação será renomeado para [ **.csvLIDO**] ou [**.csvERRO** ] caso tenha sido executado com sucesso ou erros.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/TarefasAgendadas_ImportacaoporArquivo2.png)

![](/images/2021/03/Logo_Gest_2.png) 2021026477
