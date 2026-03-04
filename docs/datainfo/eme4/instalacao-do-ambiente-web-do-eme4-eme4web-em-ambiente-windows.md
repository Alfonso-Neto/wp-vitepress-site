---
title: Instalação do ambiente Web do EME4 (EME4Web) em ambiente Windows
date: '2025-01-09'
description: 'Baixar um pacote do NGINX. Deve sempre baixar a versão estável. Site
  oficial é https://nginx.org/en/download.html Em 23/12/2024,a versão estável era
  1. 26.2. Anexo o pacote.   Instalar esse pacote em um diretório da maquina de testes/servidor.
  Recomendamos que a pasta tenha um nome de fácil identificação Exemplo: c:\sistema\nginx
  Dentro da pasta acima, acessar a pasta conf e … Ler mais'
categories:
- EME4
- EME4 Web
tags:
- EME4
- EME4Web
slug: instalacao-do-ambiente-web-do-eme4-eme4web-em-ambiente-windows
featured_image: ''
---

Baixar um pacote do NGINX. Deve sempre baixar a versão estável. Site oficial é <https://nginx.org/en/download.html>

Em 23/12/2024,a versão estável era 1.26.2.

Anexo o pacote.

![](/images/2025/01/1.png)

Instalar esse pacote em um diretório da maquina de testes/servidor. Recomendamos que a pasta tenha um nome de fácil identificação

Exemplo: c:\sistema\nginx

Dentro da pasta acima, acessar a pasta conf e substituir o nginx.conf por esse arquivo anexado.

![](/images/2025/01/2.png)

Garantir que o seguinte trecho esteja como abaixo, substituindo o endereço di000756:7024 pelo nome/ip da maquina e porta onde está instalado o M4Server que executará as requisições.

![](/images/2025/01/3-268x300.png)

Retornar a pasta onde está o Nginx (exemplo c:\sistema\nginx)

Criar uma pasta denominada EME4-WEB e gravar dentro dela o pacote de distribuição. Garantir que os arquivos estejam dentro dessa pasta e não em sub-pastas

![](/images/2025/01/4-300x185.png)

Retornar a pasta onde está o Nginx (exemplo c:\sistema\nginx)

Abrir um prompt de comando (CMD) em modo administrador

![](/images/2025/01/5-300x174.png)

Dentro do prompt de comando, acessar a pasta onde está o nginx (precisa saber navegar no prompt, usando comandos como cd\, etc) e executar o comand start nginx.

Após, validar que o nginx está no ar abrindo o browser e digitando localhost. Aparecerá a tela de login do EME4-Web.

![](/images/2025/01/6-300x162.png)
