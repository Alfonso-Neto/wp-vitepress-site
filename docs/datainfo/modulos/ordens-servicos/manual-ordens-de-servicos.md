---
title: EME4 – Manual Ordens de Serviços
date: '2019-03-20'
description: Configuração e utilização de Ordens de Serviços.
categories:
- EME4
- Ordens Serviços
tags:
- Serviços
slug: manual-ordens-de-servicos
featured_image: ''
---

Configuração e utilização de **Ordens de Serviços**.

O EME4 permite dois tipos de processos envolvendo prestação de serviços:

**1. Ordem de Serviço**

Exemplo: cliente leva seu veículo para revisões/manutenções. Neste caso é registrado uma Ordem de Serviço para controle dos produtos e serviços que serão prestados (módulos utilizados: M3OrdemServico, M3OSVeiculos e M3Crediario).

**2. Assistência Técnica**

Exemplo: cliente leva sua televisão para conserto, sendo em garantia ou não. Este processo consiste em adicionar produtos e serviços para conserto e incluir detalhes do produto que será consertado (módulos utilizados: M3OrdemServico e M3Crediario).

| O módulo M3Crediario é opcional em ambos os segmentos, podendo utilizar a aba [ ***Parcelamento*** ] do próprio documento Ordem de Serviço.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documento > Vendas > Ordens Serviço

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/01-1024x474.png)

## **Parâmetros de Filiais**

Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais

![](/images/2019/03/02-1-1024x602-1.png)

## **Definir Grupos de Acesso**

Exemplos:

**Vendas**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/04.png)

![](/images/2019/03/01-3-1.png)

**Vendas Balcão**

![](/images/2019/03/03-5.png)

## **Famílias Produtos**

Essa funcionalidade permite que a venda do produto gere, de forma automática, a prestação de um serviço.

| O serviço é apenas para controle, pois a sua execução já está embutida no custo/preço do produto.

No exemplo, abaixo, a venda do produto [ ***Pneu***] gera o serviço [***Balanceamento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/03-3-1024x375.png)

| É possível efetuar esta mesma configuração em **Grupo de Produtos** para novos cadastros.

## **Parâmetros do Usuário (Opcional)**

Elementos Fundamentais > Configurações Gerais > Parâmetros do Usuário

Marcar [ ***Usar Representante do Usuário em Pedido***s ] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/06.png)

## **Registrar Tipos de Serviço**

Ordens de Serviço > Configurações Ordem Serviço > Registrar Tipos de Serviço

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/07.png)

## **Registrar Tipos de Atendimento**

Ordens de Serviço > Configurações Ordem Serviço > Registrar Tipos de Atendimento

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/08.png)

## **Registrar Modalidades de Atendimento**

Ordens de Serviço > Configurações Ordem Serviço > Registrar Modalidades de Atendimento

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/09.png)

## **Registrar Parecer Técnico**

Ordens de Serviço > Configurações Ordem Serviço > Registrar Parecer Técnico

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/10.png)

## **Registrar Pesquisas**

Ordens de Serviço > Configurações Ordem Serviço > Registrar Pesquisas

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/11-1-1024x405.png)

# **Utilização**

## **Registrar Solicitações Ordem de Serviço**

Ordens de Serviço > Registrar Solicitações Ordem de Serviço

![](/images/2019/03/01-2-1024x419-1.png)

## **Gerar Ordens de Serviço**

Ordens de Serviço > Gerar Ordens de Serviço

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/12-2-1024x197.png)

| Para gerar a **Ordem de Serviço através da Solicitação**, o documento deve possuir a parte [***Produto O.S.*** ] habilitada em Elementos Fundamentais > Tipos de Documento > Vendas > Ordem de Serviço.

## **Ordens Serviços Simplificadas**

Ordens de Serviço > Ordens Serviços Simplificadas

![](/images/2019/03/03-2-1024x606-1.png)

| É possível utilizar esta opção somente com o **usuário logado em uma única filial**.

## **Registrar Ordens de Serviço**

Ordens de Serviço > Registrar Ordens de Serviço

Esta tela tem a mesma função que a anterior (Registrar Ordem de Serviço), porém mais completa e sem teclas de atalho.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/04-1-1024x369.png)

## **Registrar Ocorrências Serviços**

Ordens de Serviço > Registrar Ocorrências Serviços

Nesta opção é possível registrar as horas referentes à execução dos serviços para conserto do produto podendo-se, assim, faturá-los posteriormente.

![](/images/2019/03/05-1-1024x462-1.png)

## **Finalizar Ordem de Serviço**

Ordens de Serviço > Finalizar Ordem de Serviço

Esta etapa é necessária para que a Ordem de Serviço seja faturada – ou não (caso seja uma Ordem de Serviço em Garantia).

Utilizar o Ctrl + clique para selecionar mais de uma OS e [ ***Finalizar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/06-1-1024x219.png)

## **Gerar Cotação Ordem Serviço**

Ordens de Serviço > Gerar Cotação Ordem Serviço

Opção para gerar uma Cotação de Venda (no módulo Vendas).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/07-1-1024x168.png)

## **Gerar Pedido Ordem Serviço**

Ordens de Serviço > Gerar Pedido Ordem Serviço

Opção para gerar um Pedido de Venda (no módulo Vendas).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/08-1-1024x256.png)

## **Gerar Nota Ordem Serviço**

Ordens de Serviço > Gerar Nota Ordem Serviço

Opção para gerar a Nota Fiscal de Venda (no módulo Vendas).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/09-1-1024x225.png)

## **Gerar Remessa Saída Ordem Serviço**

Ordens de Serviço > Gerar Remessa Saída Ordem Serviço

Opção para gerar uma Nota de Remessa de Saída (em Remessas/Retornos).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/10-1-1024x264.png)

| O documento deve possuir a parte [ ***Produto OS*** ]. O objetivo do caso de uso é emitir uma Nota Fiscal de Remessa Saída para baixa de Estoque dos Itens utilizados na OS. Itens que não foram faturados, ou seja, trocados em garantia.

## **Reabrir Ordem Serviço**

Ordens de Serviço > Reabrir Ordem Serviço

Opção para reabrir Ordem de Serviço finalizada.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/11-2-1024x234.png)

## **Cancelar Ordem Serviço**

Ordens de Serviço > Cancelar Ordem Serviço

Opção para cancelar uma Ordem de Serviço.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/12-1-1024x197.png)

## **Registrar Pós-Vendas**

Ordens de Serviço > Registrar Pós-Vendas

Opção para responder um questionário de entrevista junto ao cliente (pós-venda).

Clicar em [ ***Alterar*** ] para responder a pesquisa.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/13-1024x342.png)

Após [ ***Confirmar*** ] é possível consultar as pesquisas. Também é possível desenvolver relatórios ou OLAPs para apuração destas informações.
