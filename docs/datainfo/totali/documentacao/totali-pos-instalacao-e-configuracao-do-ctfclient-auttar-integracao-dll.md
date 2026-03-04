---
title: Totali PoS – Instalação e Configuração do CTFClient Auttar – Integração
  DLL
date: '2023-12-05'
description: 'INSTALAR CTFCLIENT NO WINDOWS o Instalação deve ser realizada pelo pacote
  ctfclient-<versão>-windows-installshield-x86. Exemplo: ctfclient-4.3.6-6-windows-installshield-x86.
  Após a instalação e configuração do CTFClient, o terminal deve ser reiniciado.'
categories:
- Documentação
- Totali
tags:
- Auttar
- Integrador Auttar
- TEF Auttar
slug: totali-pos-instalacao-e-configuracao-do-ctfclient-auttar-integracao-dll
featured_image: ''
---

INSTALAR CTFCLIENT NO WINDOWS

o Instalação deve ser realizada pelo pacote ctfclient-<versão>-windows-installshield-x86. Exemplo: ctfclient-4.3.6-6-windows-installshield-x86.

Após a instalação e configuração do CTFClient, o terminal deve ser reiniciado.

# **Download**

Para baixar o arquivo de instalação, acesse o endereço: <https://auttar.com.br/downloads/>.

# **Instalação**

Após o download do pacote, deve ser feita a descompactação dos arquivos. Recomendamos criar uma pasta “Auttar” na qual devem ser colocados os arquivos descompactados. Abra a pasta e clique em  para dar seguimento à instalação.

![](/images/2023/12/setup-instala-CFT-Client-Auttar.png)

Clique em [Avançar] nas telas abaixo:

![](/images/2023/12/Instala-Auttar-Tela-02.png)

![](/images/2023/12/Instala-Auttar-Tela-01.png)

Em [Suporte a DLL de Automação Comercial], selecione a opção [Este recurso e todos os sub-recursos serão instalados na unidade de disco rígido local] e clique em [avançar].

![](/images/2023/12/Instala-Auttar-Tela-03-1.png)

Clique em [Configurar]

![](/images/2023/12/Instala-Auttar-Tela-04.png)

Na opção [Utilizar Gateway Https (apenas produção):] marque Sim e clique em [Avançar].

![](/images/2023/12/Instala-Auttar-Tela-05.png)

Clique novamente em[Avançar]

![](/images/2023/12/Instala-Auttar-Tela-06.png)

Em [Versão da automação Comercial:], atribua o valor: 1.00 e clique em [Avançar].

![](/images/2023/12/Instala-Auttar-Tela-07.png)

Em [Porta de comunicação:], atribua o valor: 2500 e clique em [Avançar].

![](/images/2023/12/Instala-Auttar-Tela-08.png)

Clique em [Avançar] nas telas seguintes, mantendo as marcações mostradas.

![](/images/2023/12/Instala-Auttar-Tela-09.png)

![](/images/2023/12/Instala-Auttar-Tela-10.png)

![](/images/2023/12/Instala-Auttar-Tela-11.png)

Clique em [Instalar]

![](/images/2023/12/Instala-Auttar-Tela-12.png)

Clique em [Concluir]

![](/images/2023/12/Instala-Auttar-Tela-13.png)

Ao finalizar a instalação, o integrador deverá aparecer na barra de tarefas do Windows. Caso não apareça, reinicie o pdv.

# **Permissões**

Em [Disco Local (C:) > Arquivos de Programas (x86) > Auttar[ clique com botão direito so mouse  e acesse [Propriedades > Segurança > Editar > Adicionar > Todos]  e finalize clicando em [OK].

![](/images/2023/12/Permissoes-01.png)

![](/images/2023/12/Permissoes-02.png)

![](/images/2023/12/Permissoes-03-1.png)

![](/images/2023/12/Permissoes-04.png)

# **Alteração arquivo XML (Somente para homologação)**

Abrir o arquivo configCTFClient.xml na pasta Auttar\CTFClient\bin\ e fazer a configuração abaixo:

adicionar o parâmetro **`<Parameter name=”homologacao”>true`**, abaixo da linha**`<Parameter name=”suporteHttps”>true`** que deve estar como true as duas linhas.

![](/images/2023/12/Altera-xml.png)

# **Autenticar Terminal**

Na barra de tarefas, localize o ícone do integrador, clique com o botão direito do mouse e acesse [Configurar CFTClient]. Insira os dados requisitados para fazer a autenticação. Com relação à autenticação do CTF Client, caso apresente a mensagem de erro “0241” ao inicializar o PDV, será necessário efetuar a liberação do PDV para funcionar em **ambiente de homologação**.

Para o ambiente de homologação, [**CLIQUE AQUI**](/blog/sem-categoria/totali-pos-dados-para-autenticacao-do-ctf-client-auttar.md), para ter acesso ao usuário, senha e CNPJ de configuração.

![](/images/2023/12/Autenticar-Terminal-01.png)

![](/images/2023/12/Autenticar-Terminal-03.png)

![](/images/2023/12/Autenticar-Terminal-03.png)

Após o registro, aparecerá a mensagem conforme a imagem abaixo.

![](/images/2023/12/Autenticar-Terminal-04.png)

# **Configurar Integrador**

Na barra de tarefas, localize o ícone do integrador, clique com o botão direito do mouse e acesse [Configurar CFTClient].

![](/images/2023/12/Configurar-Client-Auttar-01.png)

Acesse a opção [2] -PINPAD e informe o número da porta COM. A configuração pode ser Manual, caso você saiba o número da porta ou Automática, onde o integrador fará uma varredura para localizar e configurar a porta COM.

![](/images/2023/12/Configurar-Client-Auttar-02.png)   ![](/images/2023/12/Configurar-Client-Auttar-03.png)

Acesse a opção [1] -INICIALIZAÇÃO e depois a opção [3] – CARGA DE TABELAS, para fazer a inicialização e Carga de Tabelas. Se ocorrer o erro “0241”, verifique se o terminal já foi ativado no portal.

![](/images/2023/12/Configurar-Client-Auttar-04.png)

Para conferência os lançamentos, acesse o portal abaixo e insira as credenciais previamente fornecidas. Para ambiente de homologação, solicitar usuário e senha à consultoria da Totali.

[https://portalweb-des.auttar.com.br/AutenticadorWeb/login.jsf](https://portalweb-des.auttar.com.br/AutenticadorWeb/login.jsf "https://portalweb-des.auttar.com.br/autenticadorweb/login.jsf")

![](/images/2023/12/Login-auttar.png)

 

![](/images/2021/09/LogoGesti.png) [2023099485](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023099485)
