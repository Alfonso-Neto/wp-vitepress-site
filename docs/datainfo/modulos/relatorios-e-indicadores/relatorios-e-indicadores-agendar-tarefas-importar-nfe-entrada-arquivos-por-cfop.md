---
title: Relatórios e Indicadores – Agendar Tarefas – Importar NFe Entrada
  – Arquivos por CFOP
date: '2021-10-28'
description: EME4 – Versão 05.10.00 | Processo de importação de Notas Fiscais
  de Vendas, onde os CFOPs da tarefa agendada e do XML são diferentes, não altera
  o nome do arquivo xml.
categories:
- EME4
- EME4 Relatórios e Indicadores
tags:
- AgendadorTarefas
- CFOPs
- NotasFiscaisVendas
- TarefasAgendadas
- XMLs
slug: relatorios-e-indicadores-agendar-tarefas-importar-nfe-entrada-arquivos-por-cfop
featured_image: ''
---

**EME4 – Versão 05.10.00**| Processo de **importação de Notas Fiscais de Vendas**, onde os CFOPs da tarefa agendada e do XML são diferentes, não altera o nome do arquivo xml.

# **Utilização**

## **Arquivos por CFOP**

![](/images/2021/10/ImportarNFCFOP-3.png)

| Note que o CFOP constante no arquivo XML é [ ***5106*** ].

## **Agendar Tarefas**

Relatórios e Indicadores > Agendar Tarefas

Criar/editar a tarefa agendada [ ***Importar NFe Entrada*** ].

Nas abas [ ***Método***], [***Parâmetros***] selecionar [***Arquivos por CFOP*** ] e confirmar.

![](/images/2021/10/ImportarNFCFOP-1.png)

| Note que o CFOP selecionado para a tarefa agendada é [ ***5110*** ], isto é, diferente do CFOP constante no arquivo XML.

![](/images/2021/10/ImportarNFCFOP-2.png)

Clicar em [ ***Executar Tarefa*** ].

![](/images/2021/10/ImportarNFCFOP-4.png)

Em [ ***Ocorrências da Tarefa***] é possível visualizar o status da execução da tarefa (coluna [***Sucesso*** ] marcada/desmarcada).

| A coluna [ ***Sucesso*** ] marcada significa que a tarefa foi executada com sucesso. isto é, não foram encontrados erros no arquivo XML. No entanto, isto não significa, necessariamente, que a Nota Fiscal de Vendas tenha sido importada (como demonstrado no exemplo acima, já que os CFOPs são diferentes).

Com CFOPs da tarefa agendada e do XML diferentes, a execução da tarefa agendada **não altera o nome do arquivo xml**.

Além disso, o arquivo **LogErroImp.txt** (vazio) é criado como padrão na mesma pasta do arquivo xml importado.

![](/images/2021/10/ImportarNFCFOP-5.png)

![](/images/2021/09/LogoGesti.png) 2021086572
