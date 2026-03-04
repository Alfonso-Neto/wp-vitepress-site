---
title: Totali PoS – Instalação, Configuração e Utilização de vários Ambientes
  na mesma Máquina
date: '2021-06-16'
description: Totali PoS | Instalação, configuração e utilização de vários ambientes
  (clientes/versões) em uma mesma máquina das aplicações Totali PoS, Middeware e Web.
categories:
- Documentação
- Instalação/Configuração
- Totali
tags:
- Instalação
slug: totali-pos-instalacao-configuracao-e-utilizacao-de-varios-ambientes-na-mesma-maquina
featured_image: ''
---

**Totali PoS**| Instalação, configuração e utilização de **vários ambientes (clientes/versões) em uma mesma máquina** das aplicações Totali PoS, Middeware e Web.

# **Totali Middleware**

Para cada base de dados criar uma pasta da aplicação.

| Não será utilizado o serviço do Windows, sendo importante desativá-lo.

| Será utilizado TrayIcon (ícone ao lado do relógio do Windows) – disponível a partir da versão 6.1A r01 (versão anterior usar como GUI).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/middleware.png)

Criar o atalho no ***TotallMiddlewareService.exe***  adicionando o comando TrayIcon.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/atalhoMiddleware.png)

# **Totali PoS**

Na pasta de instalação do PoS [ C:\TotallPOS\apache-tomcat\webapps ], criar uma pasta para cada aplicação/base que deseja acessar.

Descompactar o pacote que deseja usar (no exemplo, baixo, uma para cada versão, usando a mesma base de retaguarda).

No atalho padrão do PoS, alterar ***TotaliPoS*** para o nome da nova pasta e criar o atalho.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/POS.png)

Ao acessar o sistema será criado um arquivo de conexão para essa aplicação.

Caso o database do PoS não seja totallpos, editar o arquivo de conexão e fazer a alteração.

No exemplo foi criado o arquivo Conexao_db_TotaliPOS151AQualiRel.xml (onde TotaliPOS151AQualiRel indica a aplicação).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/databasePOS.png)

# **Totali Web**

Na pasta de instalação do PoS [ C:\TotallPOS\apache-tomcat\webapps ], criar uma pasta para cada aplicação/base que deseja acessar.

Descompactar o pacote que deseja usar (no exemplo, baixo, uma para cada versão, usando a mesma base de retaguarda).

Para criar o arquivo de conexão para o banco dados desta aplicação usar o exemplo do link abaixo, alterando o texto ***NomeAplicacao*** para o nome da aplicação criada.

http://localhost:8082/**NomeAplicacao**/servlet/br.com.totall.wpconn

Será aberta a tela para informar os dados de conexão com o banco de dados.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/commerceWeb2.png)

Após confirmar será criado o arquivo de conexão [ ***TotaliCommerceWeb61AQualiRel_DBConnection.xml*** ], onde o inicio do arquivo tem o nome da aplicação.

Exemplos:

**Estrutura de Aplicações**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/EstruturaSistemas.png)

**Estrutura de Arquivos de Conexão**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/EstruturaConexao.png)

Para facilitar o uso, criar atalhos.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/06/atalhos.png)
