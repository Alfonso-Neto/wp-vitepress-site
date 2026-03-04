---
title: Totali Backoffice – Banco de Dados PostgreSQL/Oracle – Instalação
  e Configuração
date: '2019-03-01'
description: Totali Backoffice | Instalação, configuração e atualização do banco de
  dados (PostgreSQL/Oracle).
categories:
- Totali Checkout
tags:
- Instalação
- Oracle
- PostgreSQL
slug: totali-backoffice-banco-de-dados-postgresql-oracle-instalacao-e-configuracao
featured_image: ''
---

**Totali Backoffice |**Instalação, configuração e atualização do** banco de dados (PostgreSQL/Oracle)**.

# **Pré-Requisitos**

Ter realizado:

- [Totali Commerce Backoffice – PostgreSQL ODBC e BDE – Instalação e Configuração](/blog/instalacao-configuracao/postgresql-odbc-e-bde-instalacao-e-configuracao.md) ou

- [Totali Commerce Backoffice](/blog/instalacao-configuracao/totali-commerce-backoffice-bde-e-criacao-alias-oracle-instalacao-e-configuracao.md) [–](/blog/instalacao-configuracao/postgresql-odbc-e-bde-instalacao-e-configuracao.md) [BDE e Criação Alias Oracle – Instalação e Configuração](/blog/instalacao-configuracao/totali-commerce-backoffice-bde-e-criacao-alias-oracle-instalacao-e-configuracao.md)

# **Instalação**

| É **IMPRESCINDÍVEL** fazer **backup da base de dados** antes da instalação/atualização do Totali Commerce Backoffice e/ou atualização do banco de dados (PostgreSQL/Oracle).

Para instalação inicial (1a instalação), criar a pasta no servidor C:\TotallCommerce.

Para instalação inicial (1a instalação)/atualização dos executáveis, clicar [aqui](http://www.totall.com.br/ftp/Commerce/) e extrair os arquivos contidos em [ ***…TotallCommerce.zip***] na pasta [***C:\TotallCommerce*** ] do servidor.

| Em  [ ***Index of/ftp/Commerce***] constam os executáveis [**…_TotallCommerce.zip ** ] e os scripts de atualização para banco de dados Oracle [***…_Scripts_or.zip***] e PostgreSQL [***…_Scripts_pg.zip*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/atualizacao_totall1.png)

# **Atualização**

## **Banco de Dados PostgreSQL**

No arquivo [ **…_Scripts_opg.zip** ] constam o executável e os scripts de atualização do banco de dados PostgreSQL.

Fazer o download deste arquivo e descompactá-lo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/atualizacao_totall2-1.png)

Executar o arquivo [ ***TTWIZARD.exe*** ].

Na tela [ ***Totall Commerce – Wizard Upgrade***] clicar no botão [***Próximo*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard1-1.png)

Informar:

- **Tipo Banco**:  PostgreSQL;
- **Servidor:** ip/nome do servidor;
- **Database:** padrão é [ totall ], porém observar se foi criado como este nome;
- **Senha Owner**: senha do owner do banco de dados.

Clicar no botão [ ***Próximo*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard2.png)

O aplicativo irá consultar o banco de dados, identificar qual a última versão e o último comando de atualização executado e iniciar a atualização.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/banco.png)

Ao clicar em [ ***Iniciar***], o sistema será colocado “em manutenção”. Na imagem acima, o campo [***manut***] ficará com [***T*** ].

| Quando o sistema está sendo atualizado [ **manut = T**], não é possível acessá-lo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard3.png)

A tela mostra a evolução da atualização através do arquivo e número do comando do script que está sendo executado.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard4.png)

Ao concluir a execução dos scripts, clicar no botão [ ***Fechar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard5.png)

## **Banco de Dados Oracle**

No arquivo [ **…_Scripts_ora.zip** ] constam o executável e os scripts de atualização do banco de dados Oracle.

Fazer o download deste arquivo e descompactá-lo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard6.png)

Executar o arquivo [ ***TTWIZARD.exe*** ].

Na tela [ ***Totall Commerce – Wizard Upgrade***] clicar no botão [***Próximo*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard1-1.png)

Informar:

- **Tipo Banco**: Oracle;
- **Servidor:** ip/nome do servidor;
- **SID:** sid cadastrado no TNS;
- **Usuário Backup:** usuário backup;
- **Senha Backup:** senha backup;
- **Senha Owner:** senha do owner do banco de dados.

Clicar no botão [ ***Próximo*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard_backup.png)

| Os campos [ ***Usuário Backup***]  e  [***Senha Backup***] estarão desabilitados caso o campo [***Desativa Geração de Backup*** ] esteja marcado.

Como o Oracle necessita de instalação de client, o backup pode ser feito pelo servidor da aplicação ou pela estação de trabalho, sem necessidade de acesso ao servidor do banco de dados.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard_sembackup.png)

O aplicativo irá consultar o banco de dados, identificar qual a última versão e o último comando de atualização executado e iniciar a atualização.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/banco.png)

Ao clicar no botão [ ***Iniciar***], o sistema será colocado “em manutenção”. Na imagem acima, o campo [***manut***] ficará com [***T*** ].

| Quando o sistema está sendo atualizado [ ***manut = T***], não é possível acessá-lo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard3.png)

A tela mostra a evolução da atualização através do arquivo e número do comando do script que está sendo executado.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard4.png)

Ao concluir a execução dos scripts, clicar no botão [ ***Fechar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttwizard5.png)
