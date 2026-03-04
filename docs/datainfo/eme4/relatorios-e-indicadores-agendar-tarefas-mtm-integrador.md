---
title: EME4 – Relatórios e Indicadores – Agendar Tarefas – MTM Integrador
date: '2019-09-26'
description: EME4 – Versão 04.05.00 | MTM Integrador permite a execução e o
  gerenciamento de tarefas agendadas.
categories:
- EME4
tags:
- Integrações
- MTMIntCfq.exe
- MTMIntegrador
- TarefasAgendadas
slug: relatorios-e-indicadores-agendar-tarefas-mtm-integrador
featured_image: ''
---

**EME4 – Versão 04.05.00**| MTM Integrador permite a **execução e o gerenciamento de tarefas agendadas**.

| O EME4 permite agendar tarefas a serem executadas pelo Windows (Relatórios e Indicadores > Agendar Tarefas). No entanto, em algumas situações, o Windows falha ao executá-las. Sendo assim, com o intuito de **melhorar o processo de agendamento de tarefas ** (e não depender do Windows para esta execução) foi desenvolvido o aplicativo** MTM Integrador**.

| O MTM Integrador é indicado para tarefas que devem ser executadas a cada “x” minutos como, por exemplo, na importação/atualização de NFe.

| O MTM Integrador não é indicado para tarefas que demandam longos períodos (ex.: Análise de Crédito).

# **Configuração**

O MTM Integrador está localizado na pasta [ **C** ] da instalação do ERP EME4.

Para executá-lo basta dar duplo clique no arquivo **MTMIntCfg.exe**.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/MTMintCFG1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/MTMintCFG2.png)

Na aba [ ***Principal*** ] informar:

**Usuário**: usuário de execução da tarefa;

**Senha**: senha do usuário;

**Empresa [ID]**: executar o select para obter o ID da empresa:

select id from m3_empresa where codigo=X  (sendo “X” = campo [ Código ] em Elementos Fundamentais > Estrutura Interna > Empresas).

**Intervalo Processo (Segundos)**:  intervalo em segundos para checar e executar a tarefa;

Na aba [ ***Processos***] clicar no botão [***Incluir***] para agendar tarefas.

Na tela [ ***Consultar Tarefas***] serão mostradas as tarefas já cadastradas e relativas à empresa informada na aba [ ***Principal*** ]:

1. Selecionar as tarefas desejadas;
2. Clicar em [ ***Confirmar*** ] para carregá-las;
3. Clicar em [ ***Salvar*** ].

| As tarefas não precisam ser ativadas ou existirem no Windows para que sejam executadas.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/MTMintCFG4.png)

| O **MTM Integrador** deve ser iniciado manualmente através do botão [ ***Iniciar*** ].

O processamento das tarefas será iniciado conforme o tempo configurado em [ ***Intervalo Processo (Segundos)*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/MTMintCFG5.png)

Clicar em [ ***Confirmar*** ] para minimizar o aplicativo e deixá-lo disponível próximo ao relógio do Windows.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/MTMintCFG6.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/09/MTMIntegrador2.gif)
