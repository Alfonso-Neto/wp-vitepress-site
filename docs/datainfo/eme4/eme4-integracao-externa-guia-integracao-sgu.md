---
title: 'EME4 – Integração Externa: Guia Integração SGU '
date: '2023-04-13'
description: EME4 – Guia de implementação e utilização da integração EME4 X
  SGU
categories:
- EME4
- Integração Externa
- Sem categoria
tags:
- IntegracaoExterna
- IntegraçãoSGU
- SGU
slug: eme4-integracao-externa-guia-integracao-sgu
featured_image: ''
---

**EME4** – Guia de implementação e utilização da integração EME4 X SGU

## **Implementação**

### **Habilitar Integração**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Para ativar a integração EME4 x SGU, basta marcar a opção **Utiliza Integração API SGU** na aba **Geral** em Parâmetros Empresa;

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-06_11h27_45.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-06_11h27_45/#main)

### **Publicar Tabelas**

Integração Externa > Integração Banco de Dados SGU > Importação de Dados SGU

Após habilitar a integração, a ação **Publicar Tabelas API** no caso de uso de Importação de Dados SGU permite que o sistema receba os dados SGU de forma correta;

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-06_14h49_57.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-06_14h49_57/#main)

### **Configurações Integração WS**

Integração Externa > Integração WS > Configurações Integração WS

Para que o EME4 se comunique com a API SGU é necessário cadastrar no caso de uso Configurações Integração WS uma configuração com o Layout SGU, informando **URL** e o **Valor do Token** fornecido pela própria API

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-12_17h41_39.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-12_17h41_39/#main)

### **Tarefas Agendadas**

Relatórios e Indicadores > Agendar Tarefas

As tarefas agendadas criadas para a Integração SGU serão responsáveis por trazer os dados e realizar a importação automática para o sistema

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-12_10h34_01.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-12_10h34_01/#main)

### **Mapeamento Contas Financeiras**

**Despesas:**

Integração Externa > Integração Banco de Dados SGU > Mapeamento Contas Financeiras Despesas

No caso de uso de **Mapeamento de Contas Financeiras Despesas** é feita a configuração dos tipos de documentos de Despesas e o filtro dos dados que venham da SGU para definir a conta financeira que será cadastrada na despesa.

###

[Modelo de Mapeamento feito para contas financeiras em Tipos Documentos Despesa](/blog/eme4/integracao-externa-integracao-padrao-tipos-de-operacao-integracao-de-despesas-sgu.md)

**Receitas:**

Integração Externa > Integração Banco de Dados SGU > Mapeamento Contas Financeiras Receitas

No caso de uso de **Mapeamento de Contas Financeiras Receitas** é feita a configuração dos tipos de documentos de Receitas e o filtro dos dados que venham da SGU para definir a conta financeira que será cadastrada na despesa.

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-12_15h28_44.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-12_15h28_44/#main)

## **Utilização**

### **Importação**

Integração Externa > Integração Banco de Dados SGU > Importação Banco de Dados SGU

É possível visualizar os dados que estão sendo trazidos do SGU para o ERP por meio do caso de uso **Importação Banco de Dados SGU.**

Junto com cada ocorrência vêm informações de [Descrição, Tipo de Registro, sucesso (campo lógico), o ID do registro no EME4 e a sequência SGU];

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-11_15h57_21.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-11_15h57_21/#main)

### **Tipos de Registros Importados**

- Clientes;
- Fornecedores;
- Receitas;
- Despesas;
- Contabilidade.

**Clientes:**

Elementos Fundamentais > Relacionamentos > Clientes

No caso de uso de Importação de Banco de Dados SGU, as ocorrências de importação de cliente exibem no campo **Descrição** [CPF/CNPJ, Código do Cliente e Nome];

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-11_17h29_44.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-11_17h29_44/#main)

Caso a importação seja realizada com sucesso o cliente já poderá ser visualizado em **Relacionamentos > Clientes;**

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-11_17h33_10.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-11_17h33_10/#main)

**Fornecedores:**

Elementos Fundamentais > Relacionamentos > Fornecedores

No caso de uso de Importação de Banco de Dados SGU, as ocorrências de importação de cliente exibem no campo **Descrição** [CPF/CNPJ, Código do Fornecedor e Nome];

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-11_17h43_47.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-11_17h43_47/#main)

Caso a importação seja realizada com sucesso o cliente já poderá ser visualizado em **Relacionamentos > Fornecedores;**

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/2023-04-11_17h45_06.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/2023-04-11_17h45_06/#main)

**Receitas:**

Financeiro > Receitas > Registrar Receitas

Financeiro > Receitas > Consultar Títulos

Nos casos de uso **Registrar Receitas** e **Consultar Títulos** é onde as importações de Receitas do SGU aparecem (caso tenha sido feito corretamente o mapeamento de conta financeira);

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/image.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/image/#main)
[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/image-1.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/image-1/#main)

**Despesas:**

Financeiro > Despesas > Consultar Despesas

É possível visualizar os documentos de Despesa importados para o EME4 na área de Despesas do Módulo Financeiro;

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/image-2.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/image-2/#main)

**Contabilidade:**

Contabilidade > Lançamentos > Consultar Lançamentos Contas

Contabilidade > Lançamentos > Consultar Integração Externa

Na seção de **Lançamentos** do Módulo de **Contabilidade** é possível visualizar os documentos contábeis importados da integração SGU

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/image-3.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/image-3/#main)

[![](https://docs.datainfo.inf.br/wp-content/uploads/2023/04/image-4.png)](https://docs.datainfo.inf.br/eme4-integracao-externa-guia-integracao-sgu/image-4/#main)

2022121156
