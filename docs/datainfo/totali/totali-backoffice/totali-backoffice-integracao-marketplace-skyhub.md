---
title: Totali Backoffice – Integração MarketPlace SkyHub
date: '2020-08-21'
description: Integração Totali Backoffice com o MarketPlace SkyHub.
categories:
- Totali Backoffice
tags:
- Integrações
- Marketplace
- Skyhub
slug: totali-backoffice-integracao-marketplace-skyhub
featured_image: ''
---

Integração Totali Backoffice com o **MarketPlace SkyHub**.

# **Configuração**

Acessar o WSMiddleware.

Nas abas [ ***Integração***], [***SkyHub***] marcar [***Ativada***] e informar [***Tempo (em* minutos)** ] para cada integração.

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/Integracao_skyHub.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/08/Integracao_skyHub.png)

Na aba [ ***Configurações por Empresa***] editar o cadastro da empresa e preencher os dados da aba [***Marketplaces*** ].

[![](/images/2020/08/martkplace.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/08/martkplace.png)

Para manutenção dos pedidos oriundos do e-commerce pode ser utilizado a nova tela do commerce web. Para mais detalhes, acesse [aqui.](http://docs.eme4.inf.br/commerce-web-consulta-manutencao-orcamentos/)

# **Campos Integrados**

## **Cadastro**

Backoffice > Produtos > Cadastro

**Origem do Produto**

O campo origem do produto é enviado da seguinte forma:

1 : Quando o campo origem do cadastro de produto iniciar com “Estrang.”

0: Quando o campo origem do cadastro de produto não iniciar com “Estrang.”

![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/cadastroProdutoOrigem.png)

**Garantia**

Esta informação deve ser enviado em meses e campo numérico.

Como no Totali pode ser feito o controle de três formas, tem-se:

Quando na grade está informado [ ***Não Controla*** ], será enviado 0 na garantia

![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/NaoControla.png)

Quando na grade está informado [ ***Dias***], será enviado  a divisão do valor presente no campo***Garantia Validade*** por 30, resultando sempre  o valor inteiro com arredondamento pra cima, no exemplo abaixo, que são 40 dias, será considerado 2 meses.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/garantia_dias.png)

Quando na grade está informado [ ***Anos***] será multiplicado a quantidade de anos presente no campo***Garantia Validade*** por 12, no exemplo abaixo, será enviado 24 meses.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/08/garantia_Anos.png)

Quando na grade está informado [ ***Meses***] será enviado o valor presente no campo***Garantia Validade.***
