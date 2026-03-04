---
title: EME4 – Integração Externa – Integração NFe – Importar Nota
  Fiscal Eletrônica (Venda) – Importar Cliente e Categoria Default
date: '2021-10-27'
description: EME4 – Versão 05.10.00 | Processo de importação de Notas Fiscais
  de Vendas com inclusão de cliente novo/alteração de cliente já existente (com categoria
  default) no Cadastro de Clientes.
categories:
- EME4
- Integração Externa
tags:
- Clientes
- Importações
- NotasFiscaisVendas
- XMLs
slug: integracao-externa-integracao-nfe-importar-nota-fiscal-eletronica-venda-importar-cliente-e-categoria-default
featured_image: ''
---

**EME4 – Versão 05.10.00**| Processo de **importação de Notas Fiscais de Vendas** com inclusão de cliente novo/alteração de cliente já existente (com categoria default) no Cadastro de Clientes.

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Em [ ***Geral***], [***Geral*** ], editar os parâmetros da empresa.

Na aba [ ***NFe***] marcar [***Importar Cliente Importação XML***], selecionar [***Categoria Default Cliente Importação XML***] e [***Confirmar*** ].

![](/images/2021/10/ImportarNF-1.png)

# **Utilização**

## **Importar Nota Fiscal Eletrônica (Venda)**

Integração Externa > Integração NFe > Importar Nota Fiscal Eletrônica (Venda)

**Arquivo XML**

Importação de Nota Fiscal de Vendas com novo cliente: **Guilherme Livvi**.

![](/images/2021/10/ImportarNF-2a-1.png)

Informar [ ***Data de Saída***], [***Tipo de Documento***], [***Caminho***] (pasta onde está o arquivo .xml), [***Centro Custo***] , [***Tipo Movimento***] e [***Importar Notas Fiscais de Venda*** ].

| Caso [ ***CPF***] = <branco/vazio> será mostrada mensagem de alerta [***Identificação não possui endereço! Verifique cadastro!***]. A importação do XML com CPF em branco/vazio (e inclusão de novo cliente ou alteração de cliente já existente) será possível somente para clientes do exterior (tag [***UF***] =**EX **). Nesse caso, a inclusão ou alteração será feita com base no nome do cliente informado no XML (tag [***xNome*** ]).

![](/images/2021/10/ImportarNF-5.png)

O [ ***Log Importação*** ], com sucesso ou erro, será gerado ao final da importação.

![](/images/2021/10/ImportarNF-6a-1.png)

No exemplo, após a importação da NF com sucesso, além da **inclusão da Nota Fiscal de Vendas**(em Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais) tem-se, também, a **inclusão do cliente novo**[***Guilherme Livvi*** ] no Cadastro de Clientes (em Elementos Fundamentais > Relacionamentos > Clientes).

**Nota Fiscal de Vendas**

![](/images/2021/10/ImportarNF-4-1.png)

**Cliente**

![](/images/2021/10/ImportarNF-7a-1.png)

| A importação cria, como padrão, o arquivo **LogErroImp.txt ** na mesma pasta do arquivo xml importado. Além disso, o** arquivo.xml **será renomeado para** arquivo._xml**.

![](/images/2021/10/ImportarNF-3-1.png)

![](/images/2021/09/LogoGesti.png) 2021086572
