---
title: Totali Commerce Web – Aplicar Quantidade Múltipla nos Processos do E-Commerce
date: '2022-10-04'
description: 'Esse processo será usado nos casos de integração de nosso E-commerce,
  nos casos em que o produto é vendido por unidade e na integração, precisa aplicar
  o valor múltiplo cadastrado na retaguarda. Ex.: Caixa de porcelanato contendo 2
  metros, cujo valor de venda é calculado pelo valor do m².'
categories:
- Totali
- Totali Backoffice
tags:
- E-commerce
- Quantidade Múltipla
slug: totali-commerce-web-aplicar-quantidade-multipla-nos-processos-do-e-commerce
featured_image: ''
---

Esse processo será usado nos casos de integração de nosso E-commerce, nos casos em que o produto é vendido por unidade e na integração, precisa aplicar o valor múltiplo cadastrado na retaguarda.

Ex.: Caixa de porcelanato contendo 2 metros, cujo valor de venda é calculado pelo valor do m².

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais/Parâmetros por Filial

Ativar o parâmetro **[‘APLMULTECON’ – Aplica Quantidade Múltipla nos processos do E-Commerce sendo Consulta e Recepção de Pedidos?**] para que, ao integrar um venda proveniente do E-Commerce, seja aplicada o valor definido na Quantidade Múltipla no cadastro de produtos para formação do preço de venda.

![](/images/2022/10/Parametro-Aplica-Qtd-Multipla-01.png)

![](/images/2022/10/Parametro-Aplica-Qtd-Multipla-02.png)

# **Utilização**

Ao receber uma venda proveniente do E-Commerce, a API_PersisteDAV receberá a quantidade e fará a multiplicação pela Quantidade Múltipla, devolvendo o valor correto através da API_ConsultaRetaguarda. A consulta poderá ser feita pelo [Produto], [Preço] ou [Preço por Tabela]

http://intra.totall.com.br:8080/wiki/index.php/TCommerceAPI_PersisteDAV

http://intra.totall.com.br:8080/wiki/index.php/TCommerceAPI_ConsultaRetaguarda

![](/images/2022/10/Cadastro-de-Produto-QtdMul.png)

![](/images/2021/09/LogoGesti.png) [2021092947](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2021092947)
