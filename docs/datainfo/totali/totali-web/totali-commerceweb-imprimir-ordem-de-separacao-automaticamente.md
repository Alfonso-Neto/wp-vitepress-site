---
title: Totali Commerce Web – Imprimir Ordem de Separação Automaticamente
date: '2022-08-31'
description: Ao incluir uma nova Pré-Venda/DAV que exija separação de itens, a impressão
  da Ordem de Separação será automática. Banco de dados na versão 6.1F em diante.
categories:
- Totali
- Totali Commerce Web
tags:
- Imprimir Automaticamente
- Imprimir Ordem de Separação
slug: totali-commerceweb-imprimir-ordem-de-separacao-automaticamente
featured_image: ''
---

Ao incluir uma nova Pré-Venda/DAV que exija separação de itens, a impressão da Ordem de Separação será automática.

Banco de dados na versão 6.1F em diante.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros por Filial

Ativar o parâmetro de impressão automática [**IMP_SEPARACAO_AUTO ‘ Imprimir Ordem de Separação Automaticamente?’**] para que, ao final da separação dos itens, seja impressa uma ordem de separação conforme modelo pré-definido no Totali WSMiddleware. Caso não haja essa definição de modelo, será utilizado o modelo padrão.

![](/images/2022/08/Imprimir-Ordem-de-Separacao-CW.png)

## Totali WSMiddleware

Configurações por Empresa > Impressão > Ordem de Separação

Acesse o Configurador do Middleware e defina uma impressora local ou de rede onde deverá ser impressa a ordem de separação automaticamente e o modelo de documento.

![](/images/2022/08/Ordem-de-Separacao-01.png)

![](/images/2022/08/Ordem-de-Separacao-02.png)

# **Utilização**

## Totali Commerce Web

Na tela inicial de separação de itens, ao finalizar a separação e confirmar, será impressa a Ordem de Separação.

![](/images/2022/08/Tela-de-Separacao-CW.png)

![](/images/2021/09/LogoGesti.png) [2022056265](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022056265)
