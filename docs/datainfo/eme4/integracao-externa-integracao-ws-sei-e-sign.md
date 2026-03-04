---
title: EME4 – Integração Externa – Integração WS – SEI/e-Sign
date: '2020-09-28'
description: EME4 – Versão 05.04.00 | Integração de Cotações/Ordens de Compras
  com o Sistema Eletrônico de Informações – SEI/e-Sign
categories:
- EME4
- Integração Externa
tags:
- e-Sign
- Integrações
- SEI
slug: integracao-externa-integracao-ws-sei-e-sign
featured_image: ''
---

**EME4 – Versão 05.04.00**| Integração de Cotações/Ordens de Compras com o **Sistema Eletrônico de Informações – SEI/e-Sign**

| Para integração EME4 e SEI/e-Sign é necessário o módulo **M3IntegracaoESign**.

Para realizar a integração de cotações/ordens de compras com o SEI/eSign é necessário:

1. Configurar a **integração Web Service**;

2. Configurar a **integração eSign** e carregar end points e;

3. Configurar os **tipos de documentos** cotação/ordem de compras.

Após estas configurações pode-se:

1. Incluir e confirmar uma cotação/ordem de compras;

2. Consultar o log de integração da cotação/ordem de compras;

3. Consultar o número do processo no e-Sign e;

4. Executar o fluxo normal definido no SEI/e-Sign para assinatura eletrônica/aprovação da cotação/ordem de compras.

# **Configuração**

## **Configurações Integração WS**

Integração Externa > Integração WS > Configurações Integração WS

Informar [ ***Layout***], [***Descrição***], [***URL Namespace***] e [***Definição URL Serviço*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign18.png) ![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign19.png)

## **Configurações e-Sign**

Integração Externa > Integração e-Sign > Configurações > Configurações e-Sign

Informar o [ ***Serviço Configurações***] e [***Sigla Configurações***] e clicar em [***Carregar End Points*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign1.png)

Ao carregar os end points pode-se consultar séries, unidades, tipos de procedimentos, assuntos, interessados e tipos de conferência do e-sign.

### **Série e-Sign**

Integração Externa > Integração e-Sign > Configurações > Série e-Sign

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign2.png)

### **Unidade e-Sign**

Integração Externa > Integração e-Sign > Configurações > Unidade e-Sign

![](/images/2020/09/eSign3-1.png)

### **Tipo Procedimento e-Sign**

Integração Externa > Integração e-Sign > Configurações > Tipo Procedimento e-Sign

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign4.png)

### **Assuntos e-Sign**

Integração Externa > Integração e-Sign > Configurações > Assuntos e-Sign

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign5.png)

### **Interessados e-Sign**

Integração Externa > Integração e-Sign > Configurações > Interessados e-Sign

![](/images/2020/09/eSign6-1.png)

### **Tipo Conferência e-Sign**

Integração Externa > Integração e-Sign > Configurações > Tipo Conferência e-Sign

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign7.png)

## **Tipos de Documentos – Cotações/Ordens de Compras**

Elementos Fundamentais > Tipos de Documentos > Compras > Cotações/Ordens Compras

Na aba [ ***Partes Documento***] marcar [***Informação e-Sign*** ].

Na aba [ ***Informação e-Sign***] informar [***Descrição Parte Documento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign16.png)

Na aba [ ***Integração Documento***] selecionar [***Automático*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign17.png)

# **Utilização**

## **Registrar Cotação/Ordem de Compras**

Compras > Cotações de Compras > Registrar Cotação/Ordem de Compras

Ao criar e confirmar uma cotação/ordem de compras com o tipo de documento configurado para integrar com o SEI/eSign deve-se preencher, obrigatoriamente, os campos na aba referente ao e-Sign.

Informar [ ***Unidades e-Sign***], [***Tipo de Procedimento e-Sign***], [***Nível de Acesso***] e [***Obs. Unidade*** ].

Selecionar [ ***Assuntos***] e [***Interessados*** ].

Na aba [ ***Anexos*** ], incluir os anexos referente à cotação/ordem de compras.

![](/images/2020/09/eSign15-1.png)

![](/images/2020/09/eSign22-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign14.png)

## **Monitor Integração WS**

Integração Externa > Integração WS > Monitor Integração WS

Ao incluir uma cotação/ordem de compras (com tipo de documento configurado para integrar com o SEI/e-Sign) pode-se verificar se a integração foi efetuada com sucesso.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/09/eSign20.png)

## **Processos e-Sign**

Integração Externa > Integração e-Sign > Processos e-Sign

Ao incluir uma cotação/ordem de compras (com tipo de documento configurado para integrar com o SEI/e-Sign) pode-se verificar o número do processo e as ocorrências geradas no SEI/e-Sign.

![](/images/2020/09/eSign8-1-1.png)

![](/images/2020/09/eSign9-1.png)

# **SEI/e-Sign**

Através do número do processo é possível consultá-lo no [e-Sign](http://esign_homolog.datainfo.inf.br/e-sign/sip/web/login.php?sigla_orgao_sistema=LINSPER&sigla_sistema=e-Sign).

Informar o número do processo em [ ***Pesquisa*** ].

![](/images/2020/09/eSign10-1.png)

O processo e seus anexos são listados podendo-se seguir com o fluxo normal definido no SEI/e-Sign.

![](/images/2020/09/eSign11-1.png)

Informações do documento:

![](/images/2020/09/eSign13-1.png)

Anexo:

![](/images/2020/09/eSign12_-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2019050580
