---
title: Vendas – Notas Fiscais Vendas – Registrar Notas Fiscais –
  % Juros/Mora e Multa
date: '2022-01-11'
description: EME4 | Configuração de juros/mora e multa para utilização em Notas Fiscais
  de Vendas/Duplicatas.
categories:
- EME4
- EME4 Vendas
tags:
- Duplicatas
- Juros
- Mora
- Multa
- NotasFiscaisVendas
slug: vendas-notas-fiscais-vendas-registrar-notas-fiscais-juros-mora-e-multa
featured_image: ''
---

**EME4**| Configuração de ** juros/mora e multa** para utilização em Notas Fiscais de Vendas/Duplicatas.

# **Configuração**

## **Juros/Mora**

**1º.**Ao gerar a Nota Fiscal de Vendas ou Duplicata, o sistema buscará o valor de juros/mora no Cadastro de Clientes (em Elementos Fundamentais > Relacionamentos > Clientes), abas [***Condições Especiais***], [***Geral***], campo [***% Mora Diária*** ].

![](/images/2022/01/JurosMora1.png)

**2º.**Caso não tenha sido informado percentual de mora no Cadastro de Clientes, o sistema buscará o valor no Cadastro de Filiais (em Elementos Fundamentais > Estrutura Interna > Filiais), aba [***Configurações***], campo [***Taxa Mora Diária Atraso*** ].

![](/images/2022/01/JurosMora2.png)

**3º.**Caso não tenha sido informado o percentual de juros/mora diária no Cadastro de Clientes ou Cadastro de Filiais, o sistema considerará o valor de** juros/mora = zero**.

## **Multa**

**1º.**Ao gerar a Nota Fiscal de Vendas ou Duplicata, o sistema buscará o percentual de multa no Cadastro de Tipos de Documentos (em Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais), abas [***Partes Documento***], [***Parcelamento***], [***Multa***] campos [***% Multa***] e [***Dias Após Vencimento*** ].

![](/images/2022/01/JurosMora3.png)

**2º.**Caso não tenha sido informado o percentual de multa no Cadastro de Tipos de Documentos, o sistema buscará o valor no Cadastro de Clientes (em Elementos Fundamentais > Relacionamentos > Clientes), abas [***Condições Especiais***], [***Geral***], campos [***% Multa***] e [***Dias após Vencimento*** ].

![](/images/2022/01/JurosMora4.png)

**3º.**Caso não tenha sido informado o percentual de multa no Cadastro de Clientes, o sistema buscará o valor nos Parâmetros da Filial (em Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais), em Financeiro > Documento Receita Diversa, campos [***Percentual de Multa***] e [***Dias Após Vencimento*** ].

![](/images/2022/01/JurosMora5a.png)

**4º.**Caso não tenha sido informado o percentual de multa no Cadastro de Tipos de Documentos, Cadastro de Clientes ou Parâmetros da Filial, o sistema considerará o valor de** multa = zero**.

![](/images/2021/09/LogoGesti.png) 2021123566
