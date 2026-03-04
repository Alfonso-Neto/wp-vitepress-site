---
title: Totali Commerce Web – Desativar a Carga Incremental no Resgate de DAV
  do Checkout
date: '2020-06-19'
description: Totali Commerce Web | Parâmetro [ Desativar a carga incremental no resgate
  de DAV do Checkout ] para não efetuar a carga incremental no resgate de DAV.
categories:
- Totali Commerce Web
tags:
- Cargas
- DAV
slug: totali-commerce-web-desativar-a-carga-incremental-no-resgate-de-dav-do-checkout
featured_image: ''
---

**Totali Commerce Web**| Parâmetro [***Desativar a carga incremental no resgate de DAV do Checkout*** ] para não efetuar a carga incremental no resgate de DAV.

# **Configuração**

## **Totali Commerce web – Parâmetros Gerais**

Configurações > Parâmetros Gerais

Quando [ ***Desativar a carga incremental no resgate de DAV do Checkout***] estiver marcado o sistema não efetuará a carga incremental no resgate de DAV.

| É necessário efetuar a **carga completa** do Checkout pelo TTServer para que o parâmetro funcione corretamente.

![](/images/2020/06/Desativar_Carga_Incremental.png)

Quando não utilizado o Totali Commerce Web, o parâmetro poderá ser aplicado manualmente no Banco de Dados através do script:

SELECT DISABLETRIGGERS(LOWER(‘TT_PCS’));
INSERT INTO TT_PCS(ID_PCS, DATINC, ATU_EM, NOMPCS, DESPCS, TIPPCS, PCSGER, PCSFIL, PCSECF, PCSSER)
(SELECT NEXTVAL(‘SQPCS’), Agora(), Agora(), ‘DESATIVAR_CARGA_DAV’, ‘Desativar a carga incremental no resgate de DAV do Checkout’, ‘B’, ‘T’, ‘T’, ‘F’, ‘F’
FROM DUAL
WHERE NOT EXISTS (SELECT 1 AS OK
          FROM TT_PCS
          WHERE NOMPCS = ‘DESATIVAR_CARGA_DAV’));
SELECT ENABLETRIGGERS(LOWER(‘TT_PCS’));
INSERT INTO TT_IPC
(ID_PCS, VLRBOO)
SELECT ID_PCS, ‘T’
FROM TT_PCS
WHERE NOMPCS = ‘DESATIVAR_CARGA_DAV’;

![](/images/2021/09/LogoGesti.png) 2020065119
