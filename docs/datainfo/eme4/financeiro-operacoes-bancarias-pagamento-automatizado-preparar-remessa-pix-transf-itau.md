---
title: EME4 – Financeiro – Operações Bancárias – Pagamento Automatizado
  – Preparar Remessa – Pix Transf. Itaú
date: '2020-11-18'
description: EME4 – Versão 05.05.00 | Pagamentos através de chaves Pix por cliente/fornecedor
  (Telefone, E-mail, CPF/CNPJ e Chave Aleatória) a serem vinculadas nas contas bancárias
  para pagamentos de clientes/filiais do sistema (origem) e, também, de fornecedores
  (destino) e formas de pagamento Pix Transf. Itaú e Pix Transf.
categories:
- EME4
- EME4 Financeiro
tags:
- Pix
slug: financeiro-operacoes-bancarias-pagamento-automatizado-preparar-remessa-pix-transf-itau
featured_image: ''
---

**EME4 – Versão 05.05.00**| Pagamentos através de **chaves Pix por cliente/fornecedor** (Telefone, E-mail, CPF/CNPJ e Chave Aleatória) a serem vinculadas nas contas bancárias para pagamentos de clientes/filiais do sistema (origem) e, também, de fornecedores (destino) e formas de pagamento Pix Transf. Itaú e Pix Transf.

| **Outros Bancos** permitem utilizar o leiaute Pix do Banco Itaú para transferências bancárias (240 posições).

# **Configuração**

## **Configurar Informações Bancárias**

Financeiro > Operações Bancárias > Pagamento Automatizado > Configurar Informações Bancárias

Na tela [ ***Configurar Informações Bancárias***], selecionar [***Banco Itaú*** ].

Clicar nas abas [ ***Nosso Número***], [***Formas Pagamentos*** ].

Ao clicar em [ ***+***], em [***Forma Pagamento Automatizado***] selecionar** Pix Transf. Itaú ** ou** Pix Transf. Outros Bancos**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Pix_Itau_1.png)

## **Contas Bancárias**

Elementos Fundamentais > Estrutura Interna > Contas Tesouraria > Contas Bancárias

Ao criar/editar uma conta bancária Itaú tem-se os campos [ ***Chave Pix***] e [***Tipo Chave Pix*** ].

Informar [ ***Chave Pix***] (origem) e em [***Tipo Chave Pix***] selecionar** Telefone,E-mail **,** CPF/CNPJ **ou** Chave Aleatória**.

![](/images/2020/11/Pix_Itau_5-1.png)

## **Fornecedores**

Elementos Fundamentais > Relacionamentos > Fornecedores

Ao criar/editar um fornecedor, na aba [ ***Inf. Bancárias*** ], criar/editar uma conta bancária Itaú.

Na aba [ ***Geral***] informar [***Chave Pix***] (destino) e em [***Tipo Chave Pix***] selecionar** Telefone,E-mail **,** CPF/CNPJ **ou** Chave Aleatória**.

![](/images/2020/11/Pix_Itau_6-1.png)

# **Utilização**

## **Preparar Remessa**

Financeiro > Operações Bancárias > Pagamento Automatizado > Preparar Remessa

Selecionar [ ***Conta Bancária*** ] = Itaú.

Ao criar/editar [ ***Itens Borderô Itaú***], em [***Forma de Pagamento***], selecionar** Pix Transf. Itaú ** ou** Pix Transf. Outros Bancos**.

| Ao selecionar [ ***Conta Bancária Fornecedor***] verifique se a conta possui [***Chave Pix*** ].

![](/images/2020/11/Pix_Itau_2-1.png)

O preparo de remessa também pode ser realizado através da seleção rápida de campos.

Ao clicar em [ ***Ações***], [***Habilitar Seleção Rápida (F11)***] são apresentadas as abas [***Parâmetros***] e [***Parcelas*** ].

![](/images/2020/11/Pix_Itau_3-1.png)

Na aba [ ***Parâmetros***], em [***Forma de Pagamento***], selecionar** PIX Transferência Itaú ** ou** PIX Transferência Outros Bancos**.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Pix_Itau_4.png)

## **Enviar Remessa**

Financeiro > Operações Bancárias > Pagamento Automatizado > Enviar Remessa

Editar o arquivo de remessa.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Pix_Itau_7.png)

Os campos referentes à [ ***Conta Bancária*** ] vem preenchidos conforme o preparo de remessa.

Informar [ ***Arquivo Remessa***] e [***Confimar*** ].

![](/images/2020/11/Pix_Itau_8-1.png)

O arquivo de remessa (no exemplo, ArquivoRemessaItauPIX.txt) pode ser visualizado na pasta.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Pix_Itau_9.png)

![](/images/2020/11/Pix_Itau_10_-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2020076501
