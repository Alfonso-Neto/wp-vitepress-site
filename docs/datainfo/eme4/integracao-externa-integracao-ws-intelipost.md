---
title: EME4 – Integração Externa – Integração WS – Intelipost
date: '2021-04-16'
description: EME4 – Versão 05.06.00 | Integração automática EME4/Intelipost
  via Web Service e Marketplace Skyhub.
categories:
- EME4
- Integração Externa
tags:
- Integrações
- Intelipost
slug: integracao-externa-integracao-ws-intelipost
featured_image: ''
---

**EME4 – Versão 05.06.00**| Integração automática **EME4/Intelipost** via Web Service e Marketplace Skyhub.

# **Configuração**

| Documentação Intelipost: [Pedido de Entrega – Criar Pedido de Envio](https://docs.intelipost.com.br/v1/pedido-de-entrega/criar-pedido-de-envio).

## **Configurações Integração WS**

Integração Externa > Integração WS > Configurações Integração WS

Clicar em [ ***Publicar Configs. WS*** ].

Será publicada automaticamente a configuração de integração Web Service com Intelipost.

| Os parâmetros em amarelo são para testes e deve-se solicitar ao cliente os dados de produção para configuração – [ ***URL Namespace***], [***Definição URL Serviço***] e [***api-key*** ]. 

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-11.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-12.png)

## **Agendar Tarefas**

Relatórios e Indicadores > Agendar Tarefas

Configurar as tarefas agendadas para integração dos trackings com Intelipost.

Para envio dso trackings devem ser configurados os seguintes agendamentos, um por evento, com seus respectivos métodos de integração WS.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-13.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-14.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-15.png)

Cada tracking enviado gerará log nas tabelas M3_OCOEXPTMKT e M3_OCOEXPMKTP que são utilizadas, também, para controlar se o tracking já foi enviado ou não.

Os trackings que são enviados do ERP à Intelipost são:

**1. CRIAR PEDIDO ENTREGAPOST/shipment_order**

Após o Marketplace confirmar que o pedido teve o pagamento confirmado, o EME4 importa o registro de pedido de vendas e o lojista precisa emitir a NFe.

Este tracking será gerado para pedidos faturados e com NFe autorizada.

| Nesse momento será enviada a **ChaveNFe** ao Marketplace.

**2. MARCAR PEDIDOS COMO ENTREGUE A TRANSPOTADORA
POST/shipment_order/multi/ready_for_shipment/with_date**

Tracking para pedido entregue à transportadora.

Este tracking será gerado para pedidos em que o acompanhamento de entrega da NFe com [ ***Motivo***] e [***Tipo Traking***] =**Enviado – Entregue à Transportadora**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-16.png)

## **Monitor Integração WS**

Integração Externa > Integração WS > Monitor Integração WS

As tarefas agendadas executarão as chamadas ao Web Service/API da Intelipost.

Nos casos de sucesso ou falha serão criadas ocorrências no monitor de integração WS.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-17.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/Intelipost-19.png)

![](/images/2021/04/Intelipost-18-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2021024587
