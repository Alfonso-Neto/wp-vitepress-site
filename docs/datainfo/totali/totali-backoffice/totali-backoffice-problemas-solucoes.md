---
title: Totali Backoffice – Problemas & Soluções
date: '2019-03-18'
description: Lista de problemas e soluções do Totali Backoffice.
categories:
- Totali Backoffice
tags: []
slug: totali-backoffice-problemas-solucoes
featured_image: ''
---

Lista de problemas e soluções do **Totali Backoffice**.

Erro ao tentar executar o **Totali Commerce Backoffice**.

![](/images/2019/03/TotallCommerceBackoffice_Erro1.png)   ![](/images/2019/03/TotallCommerceBackoffice_Erro2.png)

**![](/images/2019/03/icone-lampada-e1552929202518.png) Possíveis Soluções**

**1.** Verificar se o Totall Commerce Config está aberto/sendo executado.

**2.** Se “sim”, fechar o Totall Commerce Config e tentar executar novamente o Totall Commerce Backoffice.

---

Erro ao tentar executar o **Totali Commerce Checkout Server**.

![](/images/2019/03/TotallCommerceCheckoutServer_Erro1.png)

**![](/images/2019/03/icone-lampada-e1552929202518.png) Possíveis Soluções**

**1.**Verificar se há o arquivo [**TTSERVER.ini** ] na pasta do Totall Commerce.

**2.**Se “não”, criar o arquivo [**TTSERVER.ini** ] com as informações abaixo e salvá-lo na mesma pasta do Totall Commerce.

[GERAL]
PORTA=5500
IPSERVIDOR=localhost
CHECKIP=1
ULTIMO_USUARIO=TOTALL
ULTIMO_TIPO_BANCO=1 ( 1- PostgreSQL ou -0 – Oracle )

---

Erro ao tentar executar o **Pentaho**.

**![](/images/2019/03/icone-lampada-e1552929202518.png) Possíveis Soluções**

**1.** Alocação de memória pode ser uma das possíveis causas do erro ao tentar executar o Pentaho.

**2.**Editar o arquivo [***spoon.bat*** ] e alterar os valores de memória.

![](/images/2019/03/pentaho8-1.png)
