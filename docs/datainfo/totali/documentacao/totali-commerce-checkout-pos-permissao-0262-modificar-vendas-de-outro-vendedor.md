---
title: Totali PoS – Permissão 0262 – Modificar vendas de outro vendedor
date: '2020-02-21'
description: Totali PoS – Versão 15.0C | Quando operador possuir a permissão
  em seu cadastro, e a operação que está sendo feita exigir uma liberação, o sistema
  não irá solicitar a liberação, pois se o usuário tem a permissão, não há necessidade
  de nova confirmação.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Permissões
slug: totali-commerce-checkout-pos-permissao-0262-modificar-vendas-de-outro-vendedor
featured_image: ''
---

**Totali PoS – Versão 15.0C |** Quando operador possuir a permissão em seu cadastro, e a operação que está sendo feita exigir uma liberação, o sistema não irá solicitar a liberação, pois se o usuário tem a permissão, não há necessidade de nova confirmação.

| Totali Commerce – Versão 5.7E

| Totali PoS – Versão 15.0C

| A permissão 0437 foi extinta e passou a fazer parte da permissão 0262.

# **Configuração**

## **Totali Backoffice**

Principal > Usuários  > Papéis > Permissões

Liberar a permissão [ ***Totall Backoffice > Usuários> Papéis > Permissões***

Para maior agilidade, aconselha-se usar o botão [Busca] e digitar “0262” para localizar rapidamente a permissão a ser marcada.

![](/images/2020/02/Papeis_Permissao-1.png)

É necessário que o usuário possua a permissão liberada em seu cadastro e o papel.

## **Cadastro**

Principal > Usuários  > Cadastro

Para maior agilidade, aconselha-se usar o botão [Busca] e digitar “0262” para localizar rapidamente a permissão a ser marcada.

Na aba  [ ***Permissões***], liberar a permissão***0262 – Abrir orçamento de outros vendedores*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/02/permissaousuário.png)

Na aba[ ***Papéis*** ] informar o papel onde foi liberada a permissão.

![](/images/2020/02/Papeis_Permissao.png)

# **Utilização**

Quando o usuário não possuir a permissão em seu cadastro, será mostrado a imagem[![](/images/2020/02/maos.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/02/maos.png), demonstrando que o mesmo necessita que outro usuário libere a seleção da pré-venda.

![](/images/2020/02/Seleciona_prevenda_sem_permissao.png)

Quando o usuário possuir  a permissão em seu cadastro, mas ela não estiver cadastrada como permissão automática,  a imagem [![](/images/2020/02/Alerta.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/02/Alerta.png)  será apresentada, informando que o usuário logado consegue editar a pré-venda com seu usuário/senha, conforme imagem abaixo. Se ele possuir a permissão e a permissão estiver cadastrada como permissão automática, não será mostrado ícone.

![](/images/2020/02/Seleciona_prevenda_com_permissao.png)
