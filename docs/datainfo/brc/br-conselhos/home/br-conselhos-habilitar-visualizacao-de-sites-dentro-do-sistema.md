---
title: BR Conselhos – Habilitar visualização de sites dentro do sistema
date: '2022-05-31'
description: BR Conselhos –  Habilitar visualização de sites dentro do sistema
categories:
- _Índice Documentação
- BR Conselhos
- BRC
- Home
- Segurança
tags: []
slug: br-conselhos-habilitar-visualizacao-de-sites-dentro-do-sistema
featured_image: ''
---

**BR Conselhos –**

**Habilitar visualização de sites dentro do sistema**

Módulo Home.

Para que o site seja aberto dentro do sistema, e não abra uma guia em separado, deve-se configurar no “web.config” do site do sistema um tag com os sites permitidos.

Isso é necessário por uma questão de segurança de infra.

Se a página não estiver configurada no web.config será exibida dentro do sistema que a página foi redirecionada.

**No web.config:**

As urls devem ser separadas por “;” em caso de configurar mais de uma url.

< appSettings >

….

< add key=”AllowedUrlToExtensionPages” value=”http://brbackoffice.brctotal.com/BackOffice_PortalDaTransparencia/;https://brctotal.movidesk.com/Account/Login;https://brctotal.movidesk.com/kb/pt-br/;http://www.brconselhos.com/” />

…

Exemplo:

![Exemplo](/images/2022/05/imgWebConfigSiteSistema.png)
