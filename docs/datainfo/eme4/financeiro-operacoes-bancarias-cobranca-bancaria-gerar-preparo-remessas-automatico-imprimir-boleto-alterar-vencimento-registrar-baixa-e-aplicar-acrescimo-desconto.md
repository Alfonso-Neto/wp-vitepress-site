---
title: EME4 – Financeiro – Operações Bancárias – Cobrança Bancária
  – Gerar Preparo Remessas Automático – Imprimir Boleto, Alterar Vencimento,
  Registrar Baixa e Aplicar Acréscimo/Desconto
date: '2019-03-04'
description: EME4 – Versão 04.03.00 | Preparo de remessas de cobrança automático
  com possibilidade de geração de remessa ao imprimir boleto, alterar vencimento,
  registrar baixa e aplicar acréscimo/desconto.
categories:
- EME4
- EME4 Financeiro
tags:
- Remessas
slug: financeiro-operacoes-bancarias-cobranca-bancaria-gerar-preparo-remessas-automatico-imprimir-boleto-alterar-vencimento-registrar-baixa-e-aplicar-acrescimo-desconto
featured_image: ''
---

**EME4 – Versão 04.03.00 |**Preparo de** remessas de cobrança** automático com possibilidade de geração de remessa ao imprimir boleto, alterar vencimento, registrar baixa e aplicar acréscimo/desconto.

# **Configuração**

## **Parâmetros Empresa**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Em [ ***Financeiro***], [***Financeiro***], marcar [***Habilitar Preparo Remessa Cobrança Automático***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/PreparoRemessaAuto_1.png)

## **Configurar Informações Bancárias**

Financeiro > Operações Bancárias > Configurar Informações Bancárias

Nas abas [ ***Nosso Número***], [***Cobrança Bancária***], [***Configuração Preparo Remessa Cobrança Automático***] informar os campos disponíveis em [***Impressão Boleto***], [***Alteração Vencimento***], [***Acrésc./Desconto***] e [***Baixa*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/PreparoRemessaAuto_2.png)

# **Utilização**

## **Gerar Preparo Remessas Automático**

Financeiro > Operações Bancárias > Cobrança Bancária > Gerar Preparo Remessas Automático

Ao imprimir boleto, alterar vencimento, aplicar acréscimo/desconto ou realizar baixa será gerada uma ocorrência.

| Para gerar a ocorrência a parcela CRE deve ter a conta bancária informada. O sistema irá preencher este campo de forma automática ao imprimir o boleto, mas também pode ser informada a conta bancária em [ ***Alterar Duplicata*** ].

A coluna [ ***Efetivado*** ] indica se a remessa da ocorrência foi gerada ou não.

Para efetuar o preparo das remessas clicar em [ ***Gerar Remessa*** ].

![](/images/2019/03/PreparoRemessaAuto_3-1.png)

É possível efetivar ou retirar a efetivação manualmente das parcelas em [ ***Ações***], [***Efetivar Selecionadas/Desefetivar Selecionadas*** ].

![](/images/2019/03/PreparoRemessaAuto_4-1.png)

## **Preparar Remessa**

Financeiro > Operações Bancárias > Preparar Remessa

As remessas geradas através do preparo automático terão a coluna [ ***Preparo Automático*** ] marcada.

![](/images/2019/03/PreparoRemessaAuto_6-1.png)

A coluna [ ***Origem Preparo Automático*** ] permite diferenciar a origem da inclusão da parcela no preparo.

Ao visualizar os detalhes da parcela é possível verificar que a mesma ficou com a configuração realizada na aba correspondente das informações bancárias.

![](/images/2019/03/PreparoRemessaAuto_5-1.png)

| Ao clicar na opção de menu [ ***Envio Remessa*** ] é possível realizar o envio da remessa ao banco.
