---
title: Totali Backoffice – BDE e Criação Alias Oracle – Instalação e Configuração
date: '2019-03-01'
description: Totali Backoffice | Instalação e configuração do BDE e criação do alias
  do Oracle.
categories:
- Instalação/Configuração
- Totali Checkout
tags:
- BDE
- Instalação
- Oracle
slug: totali-commerce-backoffice-bde-e-criacao-alias-oracle-instalacao-e-configuracao
featured_image: ''
---

**Totali Backoffice**| Instalação e configuração do **BDE e criação do alias do Oracle**.

# **Pré-Requisitos**

**1.** Instalar o client do Oracle na versão de acordo com o banco do cliente.

| Deve ser **32 bits**, caso contrário não se comunicará com a BDE.

**2.**Configurar o** TNSNAMES.ORA** para acesso ao banco da Totali. O alias deve ser totall, confirme exemplo abaixo:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/alias.png)

# **Instalação**

Clique [aqui](http://www.totall.com.br/ftp/suporte/bdesetup520.rar) para download do **BDE**.

Descompactar o arquivo [ ***bdesetup520.rar***] e executar o instalador [ ***bdesetup520.exe*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde1.png)

Clicar no botão  [ ***Next***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde2.png)

Clicar no botão  [ ***Next***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde3.png)

Acessar o botão [ ***Browse*** ] para visualizar/alterar o destino onde será instalado o BDE.

| É importante verificar o caminho da instalação para posterior execução do BDE (ex.: **C:\Program Files (x86)\Borland\Common Files\BDE**).

Clicar no botão  [ ***Next***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde4.png)

Clicar no botão [ ***Next***] e acompanhar o progresso da instalação.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde5.png)  ![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde6.png)

Clicar no botão  [ ***Finish***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde7.png)

# **Configuração**

Executar o BDE [***BDEADMIN.EXE***] constante em [ ***C:\Program Files (x86)\Borland\Common Files\BDE*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/configurar_bde1.png)

Informar usuário e senha do banco de dados.

Nas abas [ ***Configuration***], [***System***], [***INIT*** ] informar:

**Langdriver:** Pdox ANSI Intl850;
**Low Memory Usage Limit:** 128;
**MaxBufSize:** 65535;
**MaxFileHandles:** 4096;
**MemSize:** 196;
**MinBufSize:** 4096;
**ShareMemSize:** 18048.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde7.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde8.png)

Nas abas [ ***Configuration***], [***Drivers***], [***Native***], [***PARADOX***] informar:

**Langdriver:** Pdox ANSI Intl850;
**Net Dir:** apontar para a pasta onde foi instalado o Totall Commerce no servidor (esta pasta deve estar compartilhada).
**Block Size:** 16384;
**Fill Factor:** 95;
**Level:** 7.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde9-1.png)

Salvar alterações.

Nas abas [ ***Configuration***], [***Drivers***], [***Native***], [***DBASE***] informar:

**LangDriver:** ‘WEurope’ ANSI;
**Level:** 25.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/BDEDabase.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde12.png)

## **Criação Alias Oracle**

Acessar aba [ ***Databases*** ].

Clicar com botão direito do mouse na opção [ ***New*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde13.png)

Selecionar a opção [ ***ORACLE***] e clicar no botão [***OK*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde14.png)

Renomear o alias para [ ***EME4*** ].

* | O alias [ **EME4** ] será utilizado para acessar o Totali Concentrador (retaguarda).*

Alterar campos:

**Batch Count:** 800;
**Blob Size:** 999;
**Blobs To Cache:** 8192;
**Net Protocol:** TNS;
**Server Name:** ip do servidor configurado no TNS;
**Sqlqrymode:** SERVER;
**User Name:** TOTALL.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde15.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde16.png)
