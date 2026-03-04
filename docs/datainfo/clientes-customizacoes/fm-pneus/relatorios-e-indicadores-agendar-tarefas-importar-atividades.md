---
title: EME4 – Relatórios e Indicadores – Agendar Tarefas – Importar Atividades
date: '2021-08-25'
description: EME4 – Versão 05.09.00 | Tarefa agendada para importação de atividades
  de representantes vendedores e supervisores.
categories:
- EME4
- EME4 Vendas
- FM Pneus
tags:
- Atividades
- Representantes
- TarefasAgendadas
- Vendedores
slug: relatorios-e-indicadores-agendar-tarefas-importar-atividades
featured_image: ''
---

**EME4 – Versão 05.09.00**| Tarefa agendada para **importação de atividades de representantes vendedores e supervisores**.

**NOTA TÉCNICA**

Coluna **ID ** na tabela** Gama_AtividadeFM**.

**UPDATE M3_ATIVIDADFM SET CODGAMATEC = IDALTER TABLE Gama_AtividadeFM ADD ID INTEGER IDENTITY(1,1)**

- Ao **incluir** registros na tabela Gama_AtividadeFM, a coluna ID será gerada automaticamente de forma incremental.
- Ao **importar** registros (com sucesso) da tabela Gama_AtividadeFM para M3_ATIVIDADFM, a coluna IMPORTADO será alterada para “T” (conforme ID do registro que foi importado). Esse controle era feito pela coluna CODGAMATEC do registro importado e agora esta coluna será utilizada para controle de inclusão/edição na tabela M3_ATIVIDADFM.
- Quando CODGAMATEC do registro da tabela Gama_AtividadeFM a ser importado for **diferente de “0” (zero)**, o sistema filtrará os registros da tabela M3_ATIVIDADFM pela coluna ID = CODGAMATEC, atualizando-os caso sejam encontrados. Caso contrário será incluído um novo registro na tabela M3_ATIVIDADFM e atribuído na coluna CODGAMATEC o ID do registro incluído.
- Ao informar somente o Código do Representante, o sistema  baseia-se nesse código para efetuar a importação. O mesmo ocorre ao informar somente o CPF/CNPJ. Quando **ambos os campos forem informado **s, os sistema efetua a importação pelo código** ou** CPF/CNPJ.

# **Utilização**

## **Exemplo 1.**

Supondo 3 registros a serem importados (IMPORTADO = F), sendo:

- CPFCNPJREPREVEND = 20.xxx.xxx/xxxx-37 (Representante Vendedor Marcos);

- CODREPRESUP = 4178 (Representante Supervisor Eduardo);

- CODREPRESUP = 4179 (Representante Supervisor Jorge);

- CODREPRESUP = 4180 (Representante Supervisor Adriana).

##

### **Representantes**

Elementos Fundamentais > Relacionamentos > Representantes

![](/images/2021/08/RegistrarAtividades-2-1.png)

### **Agendar Tarefas**

Relatórios e Indicadores > Agendar Tarefas

Após a execução da tarefa agendada, de forma automática, tem-se a importação dos registros de atividades dos representantes.

Para executar a tarefa agendada manualmente basta selecionar a tarefa [ ***IMP ATIVIDADES***] e [***Executar tarefa*** ].

Na grid [ ***Ocorrências da Tarefa***] é possível visualizar o resultado da execução manual da tarefa através da coluna [***Sucesso ]*** (marcada/desmarcada).

![](/images/2021/08/RegistrarAtividades-3.png)

### **Registrar Atividades**

Vendas > Atividades > Registrar Atividades

Após a execução manual da tarefa [ ***IMP ATIVIDADES***], as atividades dos representantes com [***IMPORTADO***] =**F** são atualizadas conforme [***CPFCNPJREPREVEND***] e [***CODREPRESUP*** ] constantes na tabela Gama_AtividadesFM.

![](/images/2021/08/RegistrarAtividades-4-1.png)

| Todos os exemplos abaixo, considere a tabela Gama_AtividadeFM (parte superior) e, na sequência, as **Atividades FM** após execução manual da tarefa [***IMP ATIVIDADES*** ].

## **Exemplo 2.**

![](/images/2021/08/RegistrarAtividades-5-1.png)

## **Exemplo 3.**

![](/images/2021/08/RegistrarAtividades-6-1.png)

## **Exemplo 4.**

![](/images/2021/08/RegistrarAtividades-7-1.png)

## **Exemplo 5.**

![](/images/2021/08/RegistrarAtividades-8-1.png)

## **Exemplo 6.**

![](/images/2021/08/RegistrarAtividades-9-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2021075020
![](/images/2021/03/Logo_Gest_2.png) 2021108549
