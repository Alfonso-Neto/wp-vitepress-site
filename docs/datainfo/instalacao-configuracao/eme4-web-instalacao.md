---
title: EME4 Web – Instalação
date: '2018-10-23'
description: Manual de Instalação do EME4 Web.
categories:
- EME4 Web
- Instalação/Configuração
tags:
- EME4Web
- Instalação
slug: eme4-web-instalacao
featured_image: ''
---

Manual de Instalação do **EME4 Web**.

# **Pré-Requisitos**

- Aquisição **EME4 Web** junto ao Comercial EME4;
- Liberação e roteamento de uma **porta de acesso externo**, caso não queira utilizar a porta padrão 8080;
- Solicitação do módulo **M3WebEme4**.

Após liberação da aquisição do EME4 Web junto ao Comercial EME4 é necessário solicitar o **pacote Web EME4**.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/SolicitacaoModulo.png)

# **Instalação**

## **M4Server**

Acesse: [Instalação do M4Server](https://docs.datainfo.inf.br/m4server-instalacao-configuracao-atualizado/).

## **EME4 Web**

O pacote será gerado com o nome do cliente e estará compactado com a estrutura de pasta do Web EME4.

Criar uma nova pasta para o i-ERP EME4 Web (exemplo: C:\Sistemas\EME4Web\).

Descompactar os arquivos anexos do pacote nesta pasta.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/Pacote_web.png)

| Para clientes com **versão do EME4 inferior à 05.02.00** deve-se efetuar a [instalação do M3server e Nimbus](Configuração%20e Utilização M3Nimbus).

Acessar  o botão configurar os dados de acesso ao banco de dados do EME4 e selecionar o database (Oracle, Firebird ou Sql Server).

Abrir o arquivo **config.exe** da pasta C para verificar a configuração.

Acessar a pasta onde foi descompactado o pacote i-ERP EME4Web, acessar a pasta *public* e renomear o arquivo de [ ***config_default.json***] para [***config.json*** ].

Editar o arquivo [ ***config.json***] e substituir [** http://eme4web.eme4.inf.br** ] pelo domínio ou IP externo do cliente (necessário que seja IP fixo).

Caso não seja utilizada a **porta padrão do M4Server (5050)**, substitua pela porta definida pelo TI do cliente.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/Config_Jason.png)

## **Node.js**

No mesmo servidor onde está instalado o EME4 deve ser instalado o Node.js + NPM [<https://nodejs.org/en> ].

| O **NPM** normalmente acompanha a instalação do Node.js. Deve-se sempre utilizar a versão mais recente, porém, sendo a versão mínima = 8.

Após a instalação do Node.js, acessar o CMD do Windows e executar [ ***npm install forever -g*** ].

Após a instalação do forever, acessar a pasta onde foi descompactado o EME4 Web e renomear o arquivo [ ***server_default.js***] para [***server.js*** ].

| Antes de executar este comando, caso o cliente deseje liberar o acesso ao EME4 Web em uma porta diferente da 8080 é necessário editar o arquivo [ **server.js** ] na pasta EME4Web e alterar para a nova porta (exemplo: 7070).

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/server_js.png)

Editar o arquivo [ ***Install_service.js*** ] e alterar o caminho destacado pelo caminho onde está instalado o EME4 Web.

[![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/INSTALLSERVICE.png)](http://docs.eme4.inf.br/wp-content/uploads/2018/10/INSTALLSERVICE.png)

Acessar o **Prompt de Comando** como administrador e a pasta de instalação do EME4 Web.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/Acesso_dos_eme4Web.png)

Executar o comando [ ***node install_service.js***] para criar o serviço [***Eme4Web*** ] no Windows.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/servico.png)

# **Inicialização M3Server/M3Nimbus**

Editar o arquivo [ **iniciar_web.bat** ] e alterar o caminho da primeira linha pelo caminho onde está instalado o EME4 Web.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/INICIAR_WEB.png)

Criar uma **tarefa agendada no Windows** para executar o arquivo [***iniciar_web.bat*** ] de 1 em 1 minuto. Este arquivo verificará se o M3Server e o Nimbus está “travado”, fechando-o e executando-o novamente quando necessário.

No navegador da Internet, acessar o link selecionado na parte azul. Caso a porta utilizada for diferente da 8080, deve ser colocada a porta correta no final do link.

Exemplo de IP local com porta diferente da 8080: http://192.168.0.37:7070/login.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/config_json.png)

# **Erros/Soluções**

**Não acessa http://eme4web.eme4.inf.br/porta**

1. Verificar no Firewall da rede e do servidor se a porta está liberada.

2. Configurar redirecionamento da porta para o servidor onde está instalado o Pedido Web.

**Não aparece o nome da empresa**

1. Checar a liberação da porta datasnap informada no M3Nimbus.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/webEme4_LoginNaoLocalizaEmpresa.png)

**Utilização de Firebird**

Quando o cliente utiliza Firebird deve-se liberar o executável do serviço do Firebird no firewall do Windows do servidor.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/10/webEme4_FirewallFirebird.png)
