---
title: Totali Backoffice – Cálculo de Custo Médio
date: '2021-10-26'
description: Totali Backoffice | Registro de compras permite controlar o comportamento
  do cálculo do custo médio.
categories:
- Totali Backoffice
tags:
- CustoMédio
slug: totali-backoffice-calculo-de-custo-medio
featured_image: ''
---

**Totali Backoffice**| Registro de compras permite controlar o comportamento do **cálculo do custo médio**.

# **Configuração**

## **CFOP**

Principal > Outros > Compras > CFOP

Informar [ ***Código***] e selecionar [***Tipo de Custo Médio*** ].

![](/images/2020/10/tipo_de_custo_Medio_predefinido.png)

## **Usuários**

Principal > Usuários > Cadastro

Em [ ***Compras***] marcar [***0451 – Permitir alteração do Tipo de Custo Médio na compra*** ].

![](/images/2021/10/Permissao0451.png)

# **Utilização**

## **Registro**

Principal > Compras > Registro

Dependendo do **CFOP** escolhido, o custo médio será:

- **calculado**: Calculado com base no valor da entrada da mercadoria (ex: compra de mercadoria de terceiros);

- **manter custo atual**: Utilizado o valor do custo médio como sendo o custo atual, somando a quantidade da entrada no valor de custo atual. (ex.: notas de devolução de vendas emitidas pelo cliente);

- **custo zero**“: Somada somente a quantidade ao custo médio, considerando o valor como zero, reduzindo o valor final do Custo Médio (ex.: notas de bonificação).

| Em relação às versões anteriores foi renomeado o campo [ ***Atualiza Custos***] para [***Atualiza Custo Reposição***] na tela principal de Registro de Compras para melhor identificação da funcionalidade, a qual realiza atualização do Custo de Reposição após a entrada de mercadoria.  O controle do custo médio foi transferido para o campo [***Tipo de Custo Médio*** ].

São possíveis algumas combinações:

Marcar [ ***Atualiza Custo Reposição***] e selecionar [***Calculado***], [***Manter Custo Atual***] ou [***Custo Zero*** ].

![](/images/2020/10/Registro_de_Compras_01-e1635254462442.png)

Desmarcar [ ***Atualiza Custo Reposição***] e selecionar [***Calculado***], [***Manter Custo Atual***] ou [***Custo Zero*** ].

![](/images/2020/10/Registro_de_Compras_02.png)

O [ ***Tipo de Custo Médio*** ] pode ser definido pelo usuário no momento do registro da compra ou ser predefinido por CFOP para casos específicos, agilizando o processo (ex.: CFOP 2102 – Compra de Mercadoria de Terceiros, onde será sempre  Tipo de Custo Médio “Calculado”).

| A predefinição não impede que seja escolhida outra opção sendo necessário, apenas, que o usuário tenha permissão citada no início desse artigo.

![](/images/2021/10/registro_cfop_2102.png)

Ao fazer a alteração será exibida mensagem de alerta solicitando autorização.

O usuário deverá ter a permissão indicada ou solicitar a outro usuário que a tenha para autorizar.

![](/images/2021/10/alerta_troca_tipocustomedio.png)

![](/images/2021/09/LogoGesti.png) [2021064735](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2021064735)
