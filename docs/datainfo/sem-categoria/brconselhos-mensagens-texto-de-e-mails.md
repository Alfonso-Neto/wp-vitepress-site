---
title: BRConselhos – Mensagens | Texto de E-mails
date: '2024-10-01'
description: Descrição Neste artigo detalharemos a configuração de mensagens de e-mails
  de algumas rotinas automáticas de disparo de e-mail no sistema.   Parâmetros
  e Utilização Com acesso administrador, em Interno > Parâmetros > na guia Mensagens,
  clique no botão Novo para inserir nova mensagem. No campo Título, informe o título
  padrão que será exibido nos e-mail. … Ler mais
categories:
- Sem categoria
tags: []
slug: brconselhos-mensagens-texto-de-e-mails
featured_image: ''
---

## **Descrição**

Neste artigo detalharemos a configuração de mensagens de e-mails de algumas rotinas automáticas de disparo de e-mail no sistema.

## **Parâmetros e Utilização**

Com acesso administrador, em Interno > Parâmetros > na guia Mensagens, clique no botão Novo para inserir nova mensagem.

No campo **Título**, informe o título padrão que será exibido nos e-mail.

No campo **Motivo**, o sistema lista 5 motivos padrões do sistema para o disparo de e-mails utilizando esse texto configurado, segue detalhes de cada um dos motivos:

### **Acesso Sistema:**

Sistema passa a disparar e-mail com o usuário e senha de acesso ao sistema, toda vez que um requerimento de inscrição é realizada.

O Tipo de Acesso Área do Inscrito em Interno > Parâmetros > Cadastro > Serviços On-line, precisa estar na opção **Criação de usuário no requerimento**

![](/images/2024/10/2024-10-01_13h42_08.png)

**Importante **: Adicionar as tags**#Usuario **e**#Senha** para o sistema enviar o usuário e senha para o e-mail da pessoa cadastrada.

![](/images/2024/10/2024-10-01_13h38_16.png)

### **Cadastro no Sistema**

Sistema dispara e-mail de confirmação de cadastro, toda vez que um novo pré-cadastro é feito nos serviços online.

#### **Pré-requisito**

O Tipo de Acesso Área do Inscrito em Interno > Parâmetros > Cadastro > Serviços On-line, precisa estar na opção **Pré Cadastro**

![](/images/2024/10/2024-10-01_13h43_06.png)

**Importante**: O texto da mensagem deve conter a variável **#LinkAcesso**No envio, o sistema irá substituir essa variável pelo link de confirmação de cadastro. Caso ela não seja incluída no texto, os usuários não conseguirão confirmar seu cadastro.

![](/images/2024/10/2024-10-01_12h06_02.png)

### **Geração de Inscrição**

Sistema passa a disparar e-mail com o usuário e senha de acesso ao sistema, toda vez que uma nova inscrição é inserida no sistema.

**Importante:** Adicionar as tags #Usuario e #Senha para o sistema enviar o usuário e senha para o inscrito.

![](/images/2024/09/2024-09-30_16h12_26.png)

### **Geração (Pessoa Categoria)**

Sistema passa a disparar e-mail com o usuário e senha de acesso ao sistema, toda vez que um novo cadastro é inserido no sistema.

**Importante **: Adicionar as tags**#Usuario **e**#Senha** para o sistema enviar o usuário e senha para o e-mail da pessoa cadastrada.

![](/images/2024/09/2024-09-30_16h11_37.png)

### **Recuperação de Senha**

Sistema passa a disparar e-mail com o link de recuperação de senha, nas rotinas de recuperação de senha do sistema.

**Importante**: O texto da mensagem deve conter a variável **#LinkAcesso**No envio, o sistema irá substituir essa variável pelo link de confirmação de cadastro. Caso ela não seja incluída no texto, os usuários não conseguirão confirmar seu cadastro.

![](/images/2024/10/2024-10-01_11h37_53.png)

## **Informações Adicionais**

* Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
