---
title: EME4 – Relatório e Indicadores – Agendar Tarefas – KMM –
  Integração Tanquinho
date: '2021-09-28'
description: EME4 – Versão 05.09.00 | Automatização da “limpeza”
  de Notas Fiscais de Vendas não integradas no tanquinho.
categories:
- EME4
- EME4 Relatórios e Indicadores
- Marubeni
tags:
- AgendadorTarefas
- NotasFiscaisVendas
- TarefasAgendadas
slug: relatorio-e-indicadores-agendar-tarefas-kmm-integracao-tanquinho
featured_image: ''
---

**EME4 – Versão 05.09.00**| Automatização da**“limpeza” de Notas Fiscais de Vendas** não integradas no tanquinho.

# **Configuração**

## **Integrações EME4 x KMM**

Integração Externa > Integração WS > Integrações EME4 x KMM

Na aba [ ***Documentos Pendentes Integração KMM (Tanquinho)***], clicar em [***Ações***], [***Publicar Método Agendado***].

![](/images/2021/09/AgendaTarefaKMM-1.png)

## **Agendar Tarefas**

Relatório e Indicadores > Agendar Tarefas

Desativar a tarefa agendada  [ ***KMM – INTEGRAÇÃO TANQUINHO*** ].

Nas abas [ ***Método***], [***Parâmetros***] informar [***Ignorar Registros com Erro (nro dias)*** ] (número de dias que os registros com erro devem ser ignorados).

Ativar a atarefa atendada.

![](/images/2021/09/AgendaTarefaKMM-2.png)

# **Utilização**

A tarefa agendada verifica o campo [ ***Ignorar Registros com Erro (nro dias)*** ] e conforme o número de dias informado:

- atualiza o status dos registros com [ ***Status***] =**Erro** e data de criação inferior ao momento de execução menos o número de dias informado para [***Status***] =***REGISTRO IGNORADO (SEM AÇÃO DO USUÁRIO)***.

- exclui os registros sem documento associado e [ ***Status***] =**Erro **,** REGISTRO IGNORADO (IMPORT. MAIS RECENTE)**,** REGISTRO IGNORADO (MANUALMENTE)**ou** REGISTRO IGNORADO (SEM AÇÃO DO USUÁRIO)** e que possuem 365 dias ou mais.

![](/images/2021/03/Logo_Gest_2.png) 2021069307
