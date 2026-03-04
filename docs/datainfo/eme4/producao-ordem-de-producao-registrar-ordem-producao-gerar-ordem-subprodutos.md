---
title: Produção – Ordem de Produção – Registrar Ordem Produção –
  Gerar Ordem Subprodutos
date: '2021-12-10'
description: EME4 – Versão 05.11.00 | Geração de subordens de itens semiacabados
  conforme as composições da OP pai e suas predefinições.
categories:
- EME4
- Produção
tags:
- Composições
- OrdensProdução
slug: producao-ordem-de-producao-registrar-ordem-producao-gerar-ordem-subprodutos
featured_image: ''
---

**EME4 – Versão 05.11.00**| Geração de **subordens de itens semiacabados** conforme as composições da OP pai e suas predefinições.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção

Editar o tipo de documento (ex.: 01 ORDEM DE PRODUÇÃO).

Nas abas [ ***Partes Documento***], [***Geral***], [***Geral***] selecionar [***Gerar Ordem Subprodutos***] =**Composições Item OP** e [***Confirmar*** ].

**| Ficha Composição Produzido**: as subordens dos itens semiacabados são geradas conforme as composições da ficha de composição/estrutura do produzido e;

**| Composições Item OP**: as subordens dos itens semiacabados são geradas conforme as composições da OP pai e predefinições.

![](/images/2021/12/GerarOrdemSubprodutos-1.png)

## **Famílias Produtos**

Elementos Fundamentais > Produtos > Famílias Produtos

Editar família de produtos (ex.: TR000039).

Nas abas [ ***Produtos***], [***Produtos Assunto***], [***Produto Produzido***], [***Composição***], [***Descrição Adicional***] selecionar [***Máquinas de Produção***] =**PROJETOS.**

![](/images/2021/12/GerarOrdemSubprodutos-2.png)

![](/images/2021/12/GerarOrdemSubprodutos-3.png)

Na aba [ ***Outros Dados***] marcar [***Gera Ordem Produção***] e [***Confirmar*** ].

![](/images/2021/12/GerarOrdemSubprodutos-4.png)

# **Utilização**

## **Registrar Ordem Produção**

Produção > Ordem de Produção > Registrar Ordem Produção

Clicar em [ + ], selecionar [ ***Tipo de Documento***] =**01 ORDEM DE PRODUÇÃO** e informar os campos obrigatórios/necessários.

Nas abas [ ***Item Produto***], [***Composição***], [***Item Produto***] selecionar [***Produto Composição***] =**TR000039**.

Note que [ ***Gerar Ordem Produção***] está marcado e [***Máquina de Produção***] =**PROJETOS**.

Informar todos os outros campos obrigatórios/necessários e [ ***Confirmar*** ].

Clicar em [ ***Definir Estrutura de Composições Produção*** ] para incluir/alterar/excluir as composições de cada item/subitem e, desta forma, pré-definir a estrutura de geração das subordens de produção.

![](/images/2021/12/GerarOrdemSubprodutos-5.png)

![](/images/2021/12/GerarOrdemSubprodutos-6.png)

Ao informar/carregar uma composição, caso haja necessidade de geração de subordens, será possível marcar [ ***Gerar Subordem Produção*** ] a fim de gerar subordens em cascata. Além disso, será possível configurar a composição de cada subordem, sucessivamente e, também, em cascata.

As informações da composição do item da ordem de produção não podem ser alteradas, somente as informações das sub composições, porém é possível alterar a composição do item da ordem para definição da sub composição (aba [ ***Composição*** ]).

![](/images/2021/12/GerarOrdemSubprodutos-7.png)

![](/images/2021/12/GerarOrdemSubprodutos-8.png)

Ao [ ***Confirmar***] serão geradas as subordens de acordo com as predefinições feitas em [***Definir Estrutura de Composições Produção*** ].

Cada composição com [ ***Gerar Ordem Produção*** ] marcado gerará suas respectivas subordens de produção.

![](/images/2021/12/GerarOrdemSubprodutos-9.png)

| Somente composições com **papel produção ativo** geram subordens de produção

Exemplo: Produto Composição Freios Bike (Produção > Manutenção Produtos/Serviços/Composição > Manter Produtos das Composições Produzidas).

![](/images/2021/12/GerarOrdemSubprodutos-21.png)

| Após confirmar a OP pai são geradas as subordens, sendo que, **alterações na OP pai não refazem/regeram suas subordens**.

| Não é necessário selecionar [ ***Máquina de Produção*** ] em cada composição/produto semiacabado (que gera subordem). Caso não seja selecionada, será considerada a máquina da OP superior.

![](/images/2021/12/GerarOrdemSubprodutos-10.png)

### **Subordens de Produção**

![](/images/2021/12/GerarOrdemSubprodutos-11.png)

![](/images/2021/12/GerarOrdemSubprodutos-12.png)

![](/images/2021/12/GerarOrdemSubprodutos-16.png)

![](/images/2021/12/GerarOrdemSubprodutos-17.png)

![](/images/2021/12/GerarOrdemSubprodutos-18.png)

![](/images/2021/12/GerarOrdemSubprodutos-13.png)

![](/images/2021/12/GerarOrdemSubprodutos-14.png)

![](/images/2021/12/GerarOrdemSubprodutos-15.png)

Ao **confirmar a OP pai** (após gerar as subordens) será possível editar a OP pai.

Será possível, também, clicar em  [ ***Definir Estrutura de Composições Produção*** ] e visualizar as informações.

![](/images/2021/12/GerarOrdemSubprodutos-19.png)

Na tela [ ***Composição***] (após gerar as subordens) é possível visualizar a coluna [***Nº Documento Origem*** ] dos itens de composição gerados.

![](/images/2021/12/GerarOrdemSubprodutos-20.png)

**|**As** OPs filhas **(subordens) não terão acesso ao botão [***Definir Estrutura de Composições Produção***], pois a estrutura foi definida somente na** OP pai**.

![](/images/2021/09/LogoGesti.png) 20210510121
