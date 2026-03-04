---
title: BRConselhos – Configurações Módulo Offline – Solução de Fiscalização
  em Campo
date: '2023-08-18'
description: 'Descrição Nesse artigo será demonstrado as configurações necessárias
  para a Solução de Fiscalização em Campo no notebook do fiscal. Outras denominações
  comuns em documentos e artigos são: ambiente de fiscalização offline ou Módulo Offline.
  Esse artigo é direcionado para o apoio a consultoria, suporte, desenvolvimento do
  sistema BRConselhos. Porém, está publico, com o intuito de … Ler mais'
categories:
- BR Conselhos
- BRC
- Fiscalização
tags:
- Fiscal
- Fiscalização
- Módulo Offline
- Off-line
- Roteiro de Fiscalização
slug: brconselhos-sincronizacao-dos-roteiros-de-fiscalizacao
featured_image: ''
---

## **Descrição**

Nesse artigo será demonstrado as configurações necessárias para a Solução de Fiscalização em Campo no notebook do fiscal. Outras denominações comuns em documentos e artigos são: ambiente de fiscalização offline ou Módulo Offline.

Esse artigo é direcionado para o apoio a consultoria, suporte, desenvolvimento do sistema BRConselhos. Porém, está publico, com o intuito de auxiliar em alguns casos as equipes de TI do conselhos.

## **Parâmetros**

### **Pré-Requisito notebook fiscal**

O tópico de pré-requisitos não será detalhado nesse artigo, porém, é importante o consultor BRConselhos que configurar o ambiente de fiscalização offline as seguintes configurações prévias antes de dar continuidade.

1. Ativar todos os recursos, incluindo o IIS para configuração de um site localhost;
2. Instalar uma versão recente do SQL Developer, que permite restaurar bases maiores;
3. Copiar um pasta do sistema e configurar o site localhost no IIS;
4. instalação do pacote de gerenciamento do .net 6 no iis, link de download: https://dotnet.microsoft.com/en-us/download/dotnet/thank-you/runtime-aspnetcore-7.0.3-windows-hosting-bundle-installer
5. Confirme que a versão do sistema no ambiente localhost, seja a mesma do ambiente de destino;

### **Passo 1: Configuração Inicial no web.config:**

a. Configurar o arquivo web.config na tag `<system.serviceModel>` conforme demonstrado abaixo

```xml
<system.serviceModel>
<services>
<service
name=”HBSisConselho.pgsFiscalizacao.sincronizacao.SincronizacaoRoteiros”>
<endpoint address=”” behaviorConfiguration=”web” binding=”webHttpBinding”
bindingConfiguration=”webHttpBinding”
contract=”HBSisConselho.pgsFiscalizacao.sincronizacao.ISincronizacaoRoteiros” />
<endpoint address=”Basic” binding=”basicHttpBinding”
bindingConfiguration=”basicHttpBinding” name=”basicHttpEndpoint”
contract=”HBSisConselho.pgsFiscalizacao.sincronizacao.ISincronizacaoRoteiros” />
<endpoint address=”mex” binding=”mexHttpBinding”
name=”mexBasicHttpEndpoint” contract=”IMetadataExchange” />

<behaviors>
<endpointBehaviors>
<behavior name=”web”>
<webHttp helpEnabled=”true” />

<serviceBehaviors>
<behavior name=””>
<serviceMetadata httpGetEnabled=”true” httpsGetEnabled=”true” />
<serviceDebug includeExceptionDetailInFaults=”true” />

<serviceHostingEnvironment multipleSiteBindingsEnabled=”true” />
<bindings>
<basicHttpBinding>
<binding name=”basicHttpBinding” maxReceivedMessageSize=”10485760″>
<readerQuotas maxDepth=”2147483647″ maxStringContentLength=”2147483647″
maxArrayLength=”2147483647″ maxNameTableCharCount=”2147483647″ />

<webHttpBinding>
<binding name=”webHttpBinding” maxReceivedMessageSize=”10485760″>
<readerQuotas maxDepth=”2147483647″ maxStringContentLength=”2147483647″
maxArrayLength=”2147483647″ maxNameTableCharCount=”2147483647″ />
<security mode=”Transport” />

</system.serviceModel>
```

b. Adicionar a tag no WebConfig do ambiente localhost apontando para o site destino

```xml
<!– Termo de Fiscalização Offline –>
<add key=”ModoFiscalizacao” value=”offline” /> * Identifica que se trata de um ambiente offline
<add key=”URLFiscalizacaoOnline” value=”https://brc_dev.brctotal.com/dev_documentacao/”/>  ** Identifica o site destino da sincronização
```

Imagem exemplo:

![](/images/2023/08/Screenshot_1.png)

**Passo 2: Configurações Gerais de Sincronização:**

1. Acesse os parâmetros gerais de fiscalização.
2. Preencha o “BasePath” do sistema que será sincronizado.![](/images/2023/08/2024-05-22_13h45_38.png)
3. Gere um token de acesso usando as credenciais do usuário do sistema de destino.![](/images/2023/08/2024-05-22_13h50_28.png)

### **Passo 3: Verificação da Configuração de Sincronização:**

Para validar a configuração, acesse o link abaixo, substituindo “{Endereço do sistema destino}” pelo endereço real do sistema:

**{Endereço do sistema destisno}**/pgsFiscalizacao/sincronizacao/SincronizacaoRoteiros.svc/help

![](/images/2023/08/SincronizacaoRoteiros1-1024x143.png)

* Obs.: Se a página não for aberta dessa maneira, é bem provável que existe algum erro na configuração do web.config.*

### **Passo 4: Realizando a Sincronização:**

Consulte o artigo a seguir para mais detalhes da sincronização do termo de fiscalização:

> [BRConselhos – Módulo Offline – Sincronização de Termo de Fiscalização](/blog/brc/br-conselhos/fiscalizacao/brconselhos-modulo-offline-sincronizacao-de-termo-de-fiscalizacao.md)

### **Passo 5: Verificação de Erros:**

Para monitorar possíveis erros, acesse a aba de log da sincronização, localizada junto às configurações do roteiro.

Em caso de dúvidas ou problemas, não hesite em buscar suporte técnico.
