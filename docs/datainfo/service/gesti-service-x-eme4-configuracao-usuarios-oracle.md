---
title: EME4 – Gesti/Service x EME4 – Configuração Usuários Oracle
date: '2019-01-17'
description: Lista quais objetos devem ser publicados no usuário do Oracle Gesti e
  Service para a integração Gesti/Service e EME4.
categories:
- EME4
- Gesti
- Service
tags:
- Integrações
slug: gesti-service-x-eme4-configuracao-usuarios-oracle
featured_image: ''
---

Lista quais **objetos devem ser publicados no usuário do Oracle Gesti e Service** para a integração Gesti/Service e EME4.

# **Configuração**

A integração entre Gesti/Service e EME4 é feita diretamente entre bancos de dados

Sendo assim, é necessário verificar se os seguintes **objetos estão publicados no usuário do Oracle Gesti e Service**:

**User Gesti:**

**Tabelas**:
TIG_CLIENTE
TIG_REPRESENTANTE

**Sequências:**

SEQ_TIG_CLIENTE
SEQ_TIG_REPRESENTANTE

**Triggers:**
TO1_INTEG_CLIENTE
T01_INTEG_REPRESENTANTE

**Pacotes**:
PKG_INTEGRACAO_SM4

**Procedures:**
PRC_INTEGRACAO_SM4

**Funções:**
F_BUSCA_CPFCNPJ_EMPRESA

**Links de Banco de Dados:**
DBLINK_NOMECLIENTE_EME4

**User Service:**

**Funções:**
F_MASCARA_CPF_CNPJ
