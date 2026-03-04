---
title: Java, Tomcat e NFe EME4 – Instalação e Configuração
date: '2018-12-26'
description: Instalação do Java, Tomcat e NFe EME4.
categories:
- Instalação/Configuração
- NFe
tags:
- Instalação
- Java
- NFes
- Tomcat
slug: java-tomcat-e-nfe-eme4-instalacao-e-configuracao
featured_image: ''
---

Instalação do **Java, Tomcat** e **NFe EME4**.

# **Instalação**

## **Java**

O instalador do Java (versão 8 – 32 bits) pode ser obtido neste [link](https://www.oracle.com/technetwork/java/javase/downloads/jre8-downloads-2133155.html?ssSourceSiteId=otnpt).

Marcar [ ***Accept License Agreement*** ] e efetuar o download.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1.png)

## **Tomcat**

O instalador do Tomcat (versão 9) pode ser obtido neste [link](https://tomcat.apache.org/download-90.cgi).

Efetuar a instalação default, sem alterar nenhuma informação.

Ao ser apresentada a tela abaixo deve-se configurar portas de utilização, nome do serviço, usuário e senha.

![](/images/2018/12/1-1-e1634488145549.png)

Selecionar a pasta onde o Java está instalado.

![](/images/2018/12/1-2-e1634488114700.png)

Após a instalação, o serviço do apache será apresentado no Windows:

![](/images/2018/12/1-3-e1634488068830.png)

Com o serviço iniciado ao acessar o link `http://localhost:PORTA`, deverá ser apresentada a página inicial do Tomcat, confirmando que a instalação foi feita corretamente.

| A **porta** informada no link é a que foi configurada na instalação do Tomcat.

![](/images/2018/12/1-4-e1634488034221-1024x422.png)

## **NFe EME4**

Executar o instalador da aplicação (setup_nfe.exe).

Clicar em [ ***Próximo*** ].

![](/images/2018/12/1-5-e1634487978888.png)

Selecionar o local onde será instalado a NFe EME4.

![](/images/2018/12/1-6-e1634487953840.png)

Ao finalizar a instalação será apresentada a tela abaixo, onde deve-se informar o banco de dados e clicar em [ ***Testar Conexão*** ].

Se o teste da conexão for efetuado com sucesso pode-se clicar em [ ***Criar Estrutura*** ] para criar todas as tabelas no banco de dados.

| O **usuário** de acesso ao banco deve ter permissão para criação de tabelas.

![](/images/2018/12/1-7-e1634488213780.png)

Após as estruturas serem criadas, clicar em [ ***Gravar config.*** ].

![](/images/2018/12/1-8-e1634487895492.png)

No gerenciador de serviços iniciar o serviço [ ***EME4 NFe Server*** ].

| O **serviço** também pode ser iniciado pelo arquivo **NFe.bat** na pasta onde foi instalada a NFe EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-9.png)
