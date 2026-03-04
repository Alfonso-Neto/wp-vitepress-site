---
title: Totali Backoffice – Usar Próximo Código de Produto não Utilizado
date: '2025-11-19'
description: Totali Backoffice – Versão 6.9R4 Atualmente, ao cadastrar um novo
  produto, o sistema utiliza os códigos que não foram utilizados em sequência, ao
  invés de consultar o último código utilizada e somar mais um. Caso o cliente deseje
  voltar a utilizar esse método como padrão, deve desabilitar o parâmetro abaixo e
  ainda, executar um “update” … Ler mais
categories:
- Documentação
- Totali
- Totali Backoffice
tags:
- Próximo Código de Produto
slug: totali-backoffice-usar-proximo-codigo-de-produto-nao-utilizado
featured_image: ''
---

**Totali Backoffice – Versão 6.9R4**

Atualmente, ao cadastrar um novo produto, o sistema utiliza os códigos que não foram utilizados em sequência, ao invés de consultar o último código utilizada e somar mais um. Caso o cliente deseje voltar a utilizar esse método como padrão, deve desabilitar o parâmetro abaixo e ainda, executar um “update” na base do Commerce para ativar o método antigo.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Geral

Desativar o parâmetro **[‘USA_COD_PROD_NAO_UTI’, ‘Usar próximo código de produto não utilizado?** ] para que, no cadastro de um novo produto, o sistema volte a se comportar no método antigo, ou seja, vai consultar o último código utilizado e somar mais um.

![](/images/2025/04/Importante-1.png)

O padrão será sempre utilizar o código do intervalo dos códigos já utilizados. Para voltar para o método antigo, além de desativar o parâmetro, é necessário rodar manualmente o update abaixo na retaguarda. Consulte o Suporte ou a Consultoria para realizar essa etapa, caso necessário.

**UPDATE TT_COD**
**SET ULTCOD = (SELECT CAST(MAX(CODMAT) AS Numeric) FROM TT_PRO WHERE FILMAT = FILCOD)**
**WHERE CODTAB = ‘PRO’;**

![](/images/2025/11/Parametro_Codigo_Produto.png)

# **Utilização**

Principal > Produtos> Cadastro

Ao iniciar um novo cadastro de produto, observe a numeração gerada. No padrão atual, os números serão aleatórios, ou seja, o sistema busca intervalos de códigos não utilizados.

Ao desativar o parâmetro, a numeração passará a ser contínua, buscando o último código utilizado e somando mais um.

[![](/images/2021/09/LogoGesti.png) 2025103031](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025103031)
