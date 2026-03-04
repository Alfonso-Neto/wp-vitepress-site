---
title: Totali Backoffice – Cadastro Usuários, Permissões e Papéis
date: '2019-03-13'
description: Cadastro de usuários, papéis e permissões no Totali Backoffice.
categories:
- Totali Backoffice
tags:
- Permissões
- Usuários
slug: totali-backoffice-cadastro-usuarios-permissoes-e-papeis
featured_image: ''
---

Cadastro de **usuários, papéis e permissões** no Totali Backoffice.

# **Configuração**

Executar o **Totali Backoffice**[***TTBackof.exe*** ].

Informar [ ***Servidor/Usuário/Senha***] do banco de dados e [***Senha/Filial*** ] da Totali.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttBackof_acesso.png)

| O **usuário e senha do administrador Totali **, cadastrado no momento da criação do banco de dados, é de** conhecimento/uso restrito da EME**4.

## **Permissões**

Menu > Usuários > Papeis > Permissões

| As **permissões dos papéis** possuem o mesmo conceito de grupo de acesso do EME4, ou seja, a definição de um grupo de permissões e, em seguida, a associação do usuário ao grupo.

| Os campos em amarelo são de preenchimento obrigatório.

**Papel:**selecionar [***PAPEL***] e [***ENTER*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/papeis1.png)

As permissões do papel estão organizadas por módulo.

Clicar na permissão para atribuí-la ao papel e no botão [ ***OK***] para salvar as informações.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/papeis2.png)

## **Usuários**

Menu > Usuários > Cadastro

**Aba 1 – Identificação**

| Apenas [ ***Nome***] , [***Apelido***], [***Supervisor***] e [***Cód. Externo*** ] serão enviados do EME4 para o Totali Checkout.

**Usuário:**selecionar [***Usuário*** ];

**Nome:** informar nome completo do usuário;

**Apelido:** informar apelido do usuário para acesso no sistema;

**Nivel:** informar nível de acesso do usuário [***Administrador/Operador/Vendedor*** ];

**Cód. Externo:** por padrão será enviado o código interno da tabela de usuário do EME4;

**Superior:** o EME4 não possui o conceito de “usuário superior”. Neste caso será enviado o valor [***EME4*** ] que deve ser, posteriormente, alterado uma vez que o mesmo é utilizado para liberação de alguns bloqueios (ex.: o operador de caixa não possui permissão para efetuar sangria, sendo necessária a senha do supervisor para realizar a operação);

**% Desconto Máximo Permitido para Supervisor:** informar percentual de desconto máximo que o supervisor pode conceder/aprovar DAV/Pré-venda. O campo com “zeros” indica que o supervisor pode conceder o percentual de desconto sem limites;

**Senha:** informar senha;

| A [ **Senha** ] deve conter, no mínimo, 6 caracteres numéricos/alfanuméricos e não deve ser sequencial.

**Confirmação:**repetir a senha informada em [***Senha*** ];

**Unidade Negócios **: informar [***NÃO CLASSIFICADO*** ].

![](/images/2019/03/USUARIO.png)

Existem duas formas de configurar o acesso ao Totali Checkout:

**Permissões**: associar permissão(ões) específica(s) ao usuário além de seu nível de acesso (ex.: o usuário com nível de acesso “Operador” possui, ainda, a permissão específica “Cadastrar Cliente”);

**Papéis**: associar papéis ao usuário.

![](/images/2019/03/USUARIO1.png)

Clicar no botão [ ***OK***] para salvar as informações.

Na tela [ ***Aplicação de permissões no banco de dados***] clicar em [***Gerar e Aplicar Script*** ].

![](/images/2019/03/USUARIO3.png)
