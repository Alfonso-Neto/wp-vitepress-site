---
title: EME4 – Segurança – Usuários – Login – Autenticação
  via AD
date: '2020-12-03'
description: EME4 – Versão 05.05.00 | Realização de login no EME4 utilizando
  o usuário de rede, ou seja, se o usuário de rede estiver cadastrado no EME4, ao
  executá-lo será feito login de forma automática, sem precisar informar usuário e
  senha.
categories:
- EME4
tags:
- Segurança
slug: seguranca-usuarios-login-autenticacao-via-ad
featured_image: ''
---

**EME4 – Versão 05.05.00**| Realização de **login no EME4 utilizando o usuário de rede**, ou seja, se o usuário de rede estiver cadastrado no EME4, ao executá-lo será feito login de forma automática, sem precisar informar usuário e senha.

# **Configuração**

## **Usuários**

Segurança > Usuários

Cadastrar [ ***Usuário*** ] de forma idêntica ao login da rede.

| A [ ***Senha***] informada será utilizada, exclusivamente, para** desbloqueios relacionados às alçadas** (ex.: liberação de pedido bloqueado).

![](/images/2020/12/usuario-2.png)

## **Config EME4**

Executar o arquivo de configuração do ERP EME4 [ ***ConfigEME4.exe*** ] (em caso de instalação padrão, este arquivo estará na pasta “EME4\C”).

Marcar a opção [ ***Autenticação via AD*** ].

| Somente poderá acessar o sistema o usuário de rede que estiver logado no computador no momento do acesso. Ex.: se o computador estiver logado na rede com usuário “Maria”, o usuário “João” não poderá acessar o EME4 neste computador. Os usuários “**EME4**“, “**EME4Master**” e “**Publicador**” são exceções à regra.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/ConfigEme4.png)

# **Utilização**

Ao executar o EME4, **caso o usuário de rede estiver cadastrado como usuário de sistema** e:

[ ***Status***] =**Ativo** – entrará no EME4 de forma automática, sem solicitar usuário e senha.

[ ***Status***] =**Inativo** – mostrará mensagem:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/usuarioInativo.png)

[ ***Status***] =**Bloqueado** – mostrará mensagem:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/usuarioBloqueado.png)

Caso **não encontre o usuário de rede cadastrado no sistema** será apresentada a mensagem:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/12/usuarioInexistente.png)

Ao clicar em [ ***OK***] a tela de login será mostrada para que sejam informados [***Usuário***] e [***Senha*** ].

Caso o usuário de rede possua cadastro no sistema e haja a necessidade de acessar o sistema com outro usuário, por exemplo [ ***Publicador***], basta acessar o sistema, clicar no ícone [***Nova Sessão*** ] e fazer o login com o usuário desejado.

![](/images/2020/12/login-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020066709
