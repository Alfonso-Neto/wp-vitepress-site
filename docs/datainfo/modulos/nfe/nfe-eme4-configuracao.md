---
title: NFe EME4 – Configuração
date: '2018-12-28'
description: Configuração da NFe EME4.
categories:
- NFe
tags:
- NFes
slug: nfe-eme4-configuracao
featured_image: ''
---

Configuração da **NFe EME4**.

# **Configuração**

As configurações são realizadas no Server Manager, disponível através do link `http://localhost:PORTA/servernfe/`.

| A **porta** informada neste link é a mesma configurada no Tomcat no momento da instalação do NFe EME4.

## **Cadastros**

### **Emitente**

Cadastros > Emitente

Cadastro das informações de quem irá realizar a emissão das Notas Fiscais.

![](/images/2018/12/1-10-e1634492293232.png)

### **Fila de Impressão**

Cadastros > Fila de impressão

Cadastro das impressoras utilizadas.

No campo [ ***Diretório de leitura*** ] informa-se o caminho da pasta que o sistema irá ler de tempo em tempo para verificar se há novos arquivos para processar.

Informar também a impressora nas abas [ ***Contingência***] e [***Doc. Auxiliar*** ] e gravar.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-16.png)

- Se o arquivo for enviado em **TXT,**acessar o diretório onde o NFe foi instalado, na pasta [***config***], abrir o arquivo [***config.properties***]. A propriedade [***INTEGRATION_FACTORY***] deve ser [**com.g2ka.sped.integration.TextFileIntegrationFactory** ].

- Se o arquivo for enviado em **XML,**a propriedade deve ser [**com.g2ka.sped.integration.XMLFileIntegrationFactory** ].

| Essas alterações nas **propriedades** devem ser feitas com o sistema parado.

### **Usuário**

Cadastros > Usuário

Cadastro de usuários que poderão acessar o sistema.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-17.png)

### **Perfil de Usuário**

Cadastros > Perfil de Usuário

Cadastro das permissões do usuário através do perfil selecionado em seu cadastro.

![](/images/2018/12/1-18-1024x340.png)

## **Configurações**

### **Certificado Digital**

Configurações > Certificado digital

Cadastro do certificado digital para os emitentes.

![](/images/2018/12/1-11-e1634492176394.png)

### **Integração**

Configurações > Integração

Para configurar a integração deve-se selecionar o emitente.

Na aba [ ***Sistema*** ] define-se os tempos que levará para cada uma das opções descritas abaixo e se a limpeza automática do lote é realizada.

![](/images/2018/12/1-12-e1634492134633.png)

Na aba [ ***SEFAZ*** ] configura-se qual ambiente da SEFAZ será usado, o schema XSD, a versão de integração e se algum ambiente específico de contingência é utilizado.

![](/images/2018/12/1-13-e1634492086614.png)

Na aba [ ***ERP/TMS*** ] define-se a forma de integração e o diretório de retorno onde serão gravados os XMLs retornados do SEFAZ.

![](/images/2018/12/1-14-1024x360.png)

Na aba [ ***Contingência***] deve-se informar os motivos padrões de contingência existentes e se força ou não a contingência. Após todas as abas serem configuradas clicar no botão [***Gravar*** ].

![](/images/2018/12/1-15-e1634491981395.png)

### **Geral**

Configurações > Geral

Configurar a NFe para que seja possível efetuar a comunicação com a Internet.

| Configurar somente se a empresa utilizar **proxy para acesso à Internet**.

![](/images/2018/12/1-19-e1634491903149.png)

## **Sistema**

### **Limpeza de Base**

Sistema > Limpeza de Base

Limpeza da base homologação e registros temporários.

![](/images/2018/12/1-20-e1634491864387.png)

### **Migração de Base**

Sistema > Migração de Base

Exportação das informações de uma instalação para que possa ser importada em outra independente do banco de dados e sistema operacional.

![](/images/2018/12/1-23-e1634491827397.png)

### **Console**

Sistema > Console

Log das últimas ocorrências do sistema.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-24.png)

## **Status**

### **Emitente**

Status > Emitente

Consulta da situação do SEFAZ e do emitente.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-25.png)
