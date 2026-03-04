---
title: Totali PoS – Impressão Ficha Cadastral de Cliente
date: '2021-05-31'
description: Totali PoS – Versão 15.A R01 | Impressão de ficha cadastral do
  cliente.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- FichaCadastral
- Impressões
slug: totali-pos-impressao-ficha-cadastral-de-cliente
featured_image: ''
---

**Totali PoS – Versão 15.A R01**| Impressão de **ficha cadastral** do cliente.

| Totali Commerce – Versão 6.1A r01

| Totali PoS – Versão 15.A R01

# **Configuração**

## **Totali Commerce Web**

Configurações > Parâmetros > Parâmetros Gerais

Este parâmetro serve para definir se, ao cadastrar um novo cliente no PoS, será feita a impressão da ficha cadastral de forma automática.

Marcar o parâmetro [ ***Imprimir Ficha Cadastral de Cliente ao Final do Cadastro do POS*** ].

![](/images/2021/05/Imprime_Ficha_Cadastral.png)

## **Configurador do Middleware**

Acessar o WSMiddleware.

Clicar nas abas [ ***Modelos***], [***Ficha Cadastral Parceiro*** ].

Por padrão não terá nenhum modelo, porém para adicionar um movo modelo, basta clicar em [ ***Editar Modelo*** ].

Caso existam modelos, os mesmos serão apresentados para edição.

| Para edição do modelo é necessário **conhecimento em formatos do Totali**.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Middleware-Modelo.png)

Após fazer as alteração desejadas, acessar [ ***Arquivo***], [***Salvar Como***]. Nesse momento será sugerido o caminho onde está instalado o** TotallMiddleware > Report > FichaParceiro**.

| É importante **salvar no caminho indicado** para que o mesmo possa ser utilizado no PoS.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/MODELO_SALVAR.png)

# **Utilização**

No Totali PoS, acionar a tecla [ ***F11 Cliente***] para selecionar o cliente a ser impresso, navegar com seta para selecionar o registro e clicar [***Imprime*** ].

Clicar em [ ***Insere*** ] caso queira incluir um novo cliente.

Após o cadastro, caso o parâmetro de impressão estiver marcado, seguirá o mesmo comportamento ao clicar [ ***Imprime*** ].

![](/images/2021/05/BOTAO-IMPRIME-ficha.png)

Serão mostradas as opções de modelos para impressão (quando houver mais de uma).

Selecionar o formato de impressão da ficha cadastral e clicar em [ ***Confirma*** ].

![](/images/2021/05/seleciona-MODELO-IMPRESSAO.png)

Selecionar a impressora e clicar em [ ***Confirma*** ].

![](/images/2021/05/SELECIONA-IMPRESSORA.png)

Exemplo de formato padrão impresso (com o titulo alterado):

![](/images/2021/05/FICHA-CADASTRAL-Impressa.png)
