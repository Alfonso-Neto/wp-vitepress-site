---
title: EME4 – Vendas – Integração Pedidos com Totali
date: '2020-12-11'
description: Envio de pedidos de vendas do EME4 para o Totali permitindo maior flexibilidade
  para registro de DAVs (Documentos Auxiliares de Vendas) no EME4 ou Totali.
categories:
- EME4
- EME4 Vendas
tags:
- DAV
- Integrações
- PedidosVendas
slug: vendas-integracao-pedidos-com-totali
featured_image: ''
---

Envio de **pedidos de vendas do EME4 para o Totali** permitindo maior flexibilidade para registro de DAVs (Documentos Auxiliares de Vendas) no EME4 ou Totali.

# **Pré-requisitos**

Possuir os módulos abaixo:

- M3IntegracaoWS;
- M3IntegracaoTotall.

# **Configuração**

## **Tipos de Documento**

Elementos Fundamentais > Tipos de Documento > Vendas > Pedidos Vendas

Na aba [ I***ntegração Documento***], clicar em [ I***ntegração Totall***], selecionar [***Forma Integração***] =**Automático** e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/TipoDocto-1.png)

## **Configurações IntegraçãoWS**

Integração Externa > Integração WS > Configurações Integração WS

Clicar em [ ***Ações***], [***Publicar Configs. WS*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/confInteWS.png)

Após publicação padrão editar o registro e efetuar as configurações do servidor WS:

**URL Namespace **: na parte do texto em roxo, informar o** IP **ou** nome do servidor ** onde está instalado o Middleware e na parte amarela informar a** porta** do serviço do Middleware.

**Definição URL Serviço **: na parte do texto em roxo informar o** IP **ou** nome do servidor ** onde está instalado o Middleware e na parte amarela informar a** porta** do serviço do Middleware.

**Usuário Autenticação **: informar o** usuário** padrão do sistema (totall).

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/confInteWS2.png)

Após a configuração, os pedidos já podem ser feitos normalmente.

# **Utilização**

## **Monitor Integração WS**

Integração Externa > Integração WS >Monitor Integração WS

Na aba [ ***Detalhes*** ] é possível visualizar as informações do pedido inserido no Totali:

- **Status:** situação do envio de dados;
- **Descrição:** tipo de integração e nro do documento registrado no EME4;
- **Motivo:** descritivo da integração e nro do pedido gerado no Totali.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/logIntegracao.png)

A aba [ ***XML Request (Envio )*** ] mostra todos os dados enviados para o Totali.

![](/images/2020/12/logIntegracao1-1.png)

A aba [ ***XML Response (Retorno)*** ] mostra os dados de retorno como, por exemplo, o número do pedido gerado no Totali.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/logIntegracao2.png)

## **Pesquisa DAV/Pré-Venda**

Na tela [ ***Pesquisa DAV/Pré-Venda*** ] é possível verificar a DAV incluída no Totali.

![](/images/2020/12/DAVtOTALL-1.png)
