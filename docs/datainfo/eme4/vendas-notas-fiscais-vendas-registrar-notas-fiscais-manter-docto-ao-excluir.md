---
title: EME4 – Vendas – Notas Fiscais Vendas – Registrar Notas Fiscais
  – Manter Docto ao Excluir
date: '2020-07-21'
description: EME4 – Versão 05.03.00 | Opção [ Manter Docto ao Excluir ] que
  permite manter o documento importado e excluído.
categories:
- EME4
- EME4 Vendas
tags:
- Importações
- NotasFiscaisVendas
slug: vendas-notas-fiscais-vendas-registrar-notas-fiscais-manter-docto-ao-excluir
featured_image: ''
---

**EME4 – Versão 05.03.00**| Opção [***Manter Docto ao Excluir*** ] que permite manter o documento importado e excluído.

**| Liberado, no momento, apenas para o cliente Fael.**

Ao importar novamente o mesmo documento, onde campo [ ***Digitação*** ] = “Excluído”, será importado normalmente, sem apresentar mensagem que o documento já existe.

# **Configuração**

## **Tipos Operações Banco de dados**

Integração Externa > Integração Banco de dados > Tipos Operações Banco de dados

Na tela [ ***Tipos Operações Banco de Dados***] selecionar uma das opções em [***Manter Docto ao Excluir ?*** ]:

***Manter:***mantém os dados do cabeçalho e partes do documento, mas elimina as integrações (campo [***Digitação*** ] é atualizado para “Excluído”);
***Excluir:*** elimina todos os dados do documento.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/tipoOperacao.png)

# **Utilização**

## **Registrar Notas Fiscais**

Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais

Na tela [ ***Registrar Notas Fiscais Vendas***], em [***Ações*** ] tem-se as opções:

***Filtrar documentos excluídos pela importação:***lista os documentos com campo [***Digitação*** ] igual a “Excluído”.

![](/images/2020/07/documentosExcluidos-1.png)

***Remover filtro documentos excluídos pela importação:***lista os documentos com campo [***Digitação*** ] diferente de “Excluído”.

![](/images/2020/07/documentosConfirmados-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020054236
