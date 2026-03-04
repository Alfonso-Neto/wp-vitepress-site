---
title: PostgreSQL (Concentrador Varejo) – Instalação e Configuração
date: '2019-08-09'
description: Instalação e configuração do PostgreSQL para o concentrador do varejo.
categories:
- Totali Checkout
tags:
- Instalação
- PostgreSQL
slug: postgresql-concentrador-varejo-instalacao-e-configuracao
featured_image: ''
---

Instalação e configuração do **PostgreSQL** para o concentrador do varejo.

# **Instalação**

Fazer download por [PostgreSQL](https://www.enterprisedb.com/downloads/postgres-postgresql-downloads).

Fazer download da versão 9.5.XX (release 18) verificando a versão do sistema operacional do servidor onde será instalado.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql00.png)

Executar o instalador.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql2.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql3-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql4-1.png)

Informar [ ***Password***] =***ttq1w2e3***.

| Mantenha a **senha padrão** para facilitar o acesso pelo Suporte Totali/EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql5-1.png)

Manter a porta padrão **5432.**

| Porta não deve ser alterada, pois o funcionamento do sistema depende dessa configuração padrão.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql6.png)

Em [ ***Locale***] informar** C**.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql7-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql8-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql9-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql10.png)

# **Configuração**

Na pasta onde foi efetuada a instalação do PostgreSQL, localizar o arquivo [ …\PostgreSQL\9.5\data\pg_hba.conf] e editá-lo.

Inserir uma nova linha abaixo da linha selecionada em amarelo.

Após ajuste, salvar e fechar o arquivo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql011.png)

Inserir a linha conforme abaixo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql011_1.png)

| Com esta configuração **qualquer ip da rede terá acesso ao banco de dados**.

Definir as [configurações de uso do servidor](https://pgtune.leopard.in.ua/#/) do PostgreSQL:

**D.B Version:** versão do PostgreSQL;

**OS Type:** informar o sistema operacional onde foi instalado o PostgreSQL;

**DB Type:**selecionar [***Online transaction processing systems*** ];

**Total Memory (RAM):** selecionar a quantidade de memória que deseja reservar para o PostgreSQL;

**Number of CPUs:** número de CPUs disponíveis no servidor;

**Number of Conections:** número de conexões simultâneas que pode haver no banco de dados;

**Data Storage:**selecionar [***SSD storage*** ].

Clicar em [ ***Generate*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql012.png)

As configurações geradas são listadas em amarelo.

| Importante **guardar estas informações** para posterior ajustes das configurações do PostgreSQL.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql012-_1.png)

Na pasta onde foi efetuado a instalação do postgresql, localizar o arquivo [ …\PostgreSQL\9.5\data\postgresql.conf] e editá-lo.

Localizar cada uma das variáveis no arquivo de configuração e substituí-las pelos valores gerados pelo site.

| Caso a linha no arquivo ref. a variável iniciar com [ **#** ], limpar este caractere.

![](/images/2019/08/postgresql013-1.png)

Localizar a linha [ ***#standard_conforming_strings = on***] e alterá-la para [***standard_conforming_strings = off*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql014.png)

Após ajustes, salvar e fechar o arquivo de configurações.

Reiniciar o serviço do PostgreSQL.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql15.png)

Criar pasta onde será instalado o Totali Concentrador.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql016_1-1.png)

Com o botão direito do mouse, acessar [ ***Propriedades*** ].

Na aba [ ***Segurança*** ] adicionar permissão total à pasta para todos os usuários.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql016_2.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql016_3.png)

Fazer [download](http://www.totall.com.br/ftp/PostgreSQL/postgres_totall_95_win.zip) e salvar na pasta criada para o Totali Concentrador (Instaladores).

Acessar o aplicativo [ ***PGADMIN*** ].

Acessar o servidor utilizando a senha informada na instalação.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql022.png)

Clicar com o botão direito do mouse em  [ ***Login Roles***] e selecionar [***New Login Role*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql023.png)

Informar [ ***Role Name***] = [***TOTALL*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql024.png)

Informar [ ***Password*** ]  (senha para o usuário TOTALL/padrão = 112233).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql025.png)

Marcar todas as opções e clicar em [ ***OK*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql026.png)

## **Criação da Base de Dados**

Clicar com o botão direito do mouse em  [ ***Databases***] e selecionar [***New Database*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql027.png)

Informar [ ***Name***] =**totall** e [***Owner***] =***TOTALL.*

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql28-1.png)

Em [ ***Definition*** ] informar:

**Enconding**: LATIN1

**Template**: template0

**Tablespace**: pg_default

**Collation**: C

**Character type:** C

Clicar em [ ***OK*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql029.png)

## **Criação da Conexão Base de Produção**

Acessar [ ***Database***] =**totall.**

Clicar com o botão direito do mouse em [ ***New Schema*** ].

![](/images/2019/08/schema.png)

Informar [ ***Name***] =**TOTALL** e [***Owner***] =**TOTALL**.

Clicar em [ ***OK*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/SCHEMA2.png)

Executar o SQL Editor (no database totall).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/sql2.png)

Excluir o script default e executar os comandos:

CREATE EXTENSION tablefunc;
create extension fuzzystrmatch;

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/sql.png)

Executar a criação das funções contidas no [arquivo.](http://docs.eme4.inf.br/wp-content/uploads/2019/08/pgsql_functions.zip)

| Executar **função a função** para garantir a ausência de erros.

Executar o comando para permissão do usuário:

ALTER USER “TOTALL” SET SEARCH_PATH=”TOTALL” ,PUBLIC, PG_CATALOG;

Adicionar o caminho da instalação do PostgreSQL nas variáveis de sistema.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/variavelsistema.png)

Criar arquivo [ ***pgset.bat***] e salvá-lo na** pasta bin** do PostgreSQL

O arquivo deve possuir o conteúdo:

set pgclientencoding=LATIN1
chcp 850

Acessar o **Prompt de Comando do Windows** como administrador e executar o comando: pgset

No exemplo, abaixo, o arquivo de backup padrão foi descompactado na pasta C:\TotallC\install\.

Acessar a pasta onde foi disponibilizado o backup padrão.

| **Base padrão** – sempre deve ser solicitado ao suporte a base atualizada.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/postgresql47.png)

Executar o comando de importação de dados:

psql -p 5432 -U TOTALL -f padrao.dmp totall

Depois de concluir, executar a atualização do [ttwizard](http://docs.eme4.inf.br/instalacao-atualizacao-totall-commerce-backoffice/).
