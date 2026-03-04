---
title: Totali Backoffice – PostgreSQL ODBC e BDE – Instalação e Configuração
date: '2019-03-01'
description: Totali Backoffice | Instalação e configuração do PostgreSQL ODBC e BDE.
categories:
- Instalação/Configuração
- Totali Checkout
tags:
- BDE
- Instalação
- ODBC
- PostgreSQL
slug: postgresql-odbc-e-bde-instalacao-e-configuracao
featured_image: ''
---

**Totali Backoffice**| Instalação e configuração do **PostgreSQL ODBC e BDE**.

# **Instalação**

## **PostgreSQL ODBC – PG 9.5**

| Clique [aqui](https://files.totall.com.br/instaladores/suporte/psqlodbc.msi) para download do **PostgreSQL ODBC**.

Localizar [ ***odbc***] no Windows e selecionar [***Fontes de Dados ODBC ( 32 bits )***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Configurar_Odbc1.png)

Acessar a aba [ ***DSN de Sistema],*clicar em[ ***Adicionar]* para criar o acesso ao banco de dados*,* selecionar *[ **PostgreSQL***] e clicar [***Concluir*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Configurar_Odbc2.png)

Na tela [ ***PostgreSQL ODBC Driver (psqlODBC) Setup*** ] informar:

**Data Source**: Totall_PostgreSQL;
**Database:** nome do database criado no postgreSQL – padrão a ser criado é [ totall ];
**Server:** nome/ip do servidor do banco de dados.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Configurar_Odbc3.png)

Clicar em [ ***Datasource*** ].

Marcar [ ***Longest*** ].

Desmarcar [ ***Text as LongVarChar***], [***Unkowns as LongVarChar***] e [***Bools as Char*** ].

Em [ ***Max Varchar***] e [***Max LongVarChar***] informar [***4000*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Configurar_Odbc4.png)

Clicar na aba [ ***Page 2***], marcar a opção [ ***bigint***] e clicar no botão [ ***OK***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Configurar_Odbc5png.png)

Clicar nos botões [ ***Save***] e [***OK*** ] para sair.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Configurar_Odbc6.png)

## **PostgreSQL ODBC – PG 16**

Clique [AQUI](https://docs.datainfo.inf.br/wp-content/uploads/2019/03/psqlodbc.zip)  para fazer o download do **PostgreSQL ODBC**.

Acessar a aba [ ***DSN de Sistema],*clicar em[ ***Adicionar]* para criar o acesso ao banco de dados*,* selecionar *[ **PostgreSQL ANSI***] e clicar [***Concluir*** ].

![](/images/2019/03/ODBC_PG16_01.png)

Na tela [ ***PostgreSQL ODBC Driver (psqlODBC) Setup*** ] informar:

**Data Source**: Totall_PostgreSQL;
**Database:** nome do database criado no postgreSQL – padrão a ser criado é [ totali ];
**Server:** nome/ip do servidor do banco de dados.

![](/images/2019/03/ODBC_PG16_02.png)

Clicar em [ ***Datasource*** ].

Marcar [ ***Don’t Know***].

Desmarcar [ ***Text as LongVarChar***], [***Unkowns as LongVarChar***] e [***Bools as Char*** ].

Em [ ***Max Varchar***] e [***Max LongVarChar***] informar [***8191*** ].

![](/images/2019/03/ODBC_PG16_03.png)

Clicar na aba [ ***Page 2***], marcar a opção [ ***bigint***] e [**default **] e clicar no botão [***OK***].

![](/images/2019/03/ODBC_PG16_04.png)

Clicar nos botões [ ***Save***] e [***OK*** ] para sair.

## **BDE**

| Clique [aqui](https://files.totall.com.br/instaladores/suporte/bdesetup520.rar) para download do **BDE.**

Descompactar o arquivo [ ***bdesetup520.rar***] e executar o instalador [ ***bdesetup520.exe*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde1.png)

Clicar no botão [ ***Next***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde2.png)

Clicar no botão [ ***Next***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde3.png)

Acessar o botão [ ***Browse*** ] para visualizar/alterar o destino onde será instalado o BDE.

| É importante verificar o caminho da instalação para posterior execução do BDE (ex.: C:\Program Files (x86)\Borland\Common Files\BDE).

Clicar no botão [ ***Next***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde4.png)

Clicar no botão [ ***Next***] e acompanhar o progresso da instalação.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde5.png)  ![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde6.png)

Clicar no botão  [ ***Finish***].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/Instalacao_Bde7.png)

# **Configuração**

| Ao criar o acesso ao banco de dados no ODBC, este constará também no BDE, sendo necessário alguns ajustes.

Executar o BDE [***BDEADMIN.EXE***] constante em [ ***C:\Program Files (x86)\Borland\Common Files\BDE*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/configurar_bde1.png)

Informar usuário e senha do banco de dados.

Clicar em [ ***Totall_PostgreSQL*** ].

Na aba [ ***Databases*** ] informar:

**Batch Count:** 800;
**Blob Size:** 999;
**Blobs to Cache:** 8192;
**ODBC DSN:** Totall_PostgreSQL;

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/configurar_bde2.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde3.png)

Nas abas [ ***Configuration***], [***Drivers***], [***ODBC***], [***PostgreSQL*** ] informar:

**Batch Count:** 800;
**Blob Size:** 999;
**Blobs to Cache:** 8192.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde4.png)

Salvar alterações e clicar no [ ***OK*** ] da mensagem de alerta.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde5.png)  ![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde6.png)

Nas abas [ ***Configuration***], [***System***], [***INIT*** ] informar:

**Langdriver:** Pdox ANSI Intl850;
**Low Memory Usage Limit:** 128;
**MaxBufSize:** 65535;
**MaxFileHandles:** 4096;
**MemSize:** 196;
**MinBufSize:** 4096;
**SharedMemSize:** 18048.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde7.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde8.png)

Nas abas [ ***Configuration***], [***Drivers***], [***Native***], [***PARADOX***] informar:

**Langdriver:** Pdox ANSI Intl850;
**Net Dir:** apontar para a pasta onde foi instalado o Totall Commerce no servidor (esta pasta deve estar compartilhada);
**Block Size:** 16384;
**Fill Factor:** 95;
**Level:** 7.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde9-1.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde10.png)

Nas abas [ ***Configuration***], [***Drivers***], [***Native***], [***DBASE***] informar:

**LangDriver:** ‘WEurope’ ANSI;
**Level:** 25.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/BDEDabase.png)

Salvar alterações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/configurar_bde12.png)
