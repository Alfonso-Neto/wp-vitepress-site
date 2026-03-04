---
title: Totali PoS- Depósito Parcelado em Conta Corrente
date: '2022-07-20'
description: Totali PoS – Versão 15.1Br27 | Implementada a possibilidade de
  fazer depósito parcelado com cartão de crédito na Conta Corrente do cliente via
  TEF ou cartão manual. Exige que o banco de dados esteja na versão 6.1Er0.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Depósito Conta Corrente PoS
- Depósito Parcelado PoS
- Parâmetros Commerce Web
slug: totali-pos-deposito-parcelado-em-conta-corrente
featured_image: ''
---

**Totali PoS – Versão 15.1Br27** | Implementada a possibilidade de fazer depósito parcelado com cartão de crédito na Conta Corrente do cliente via TEF ou cartão manual.

Exige que o banco de dados esteja na versão 6.1Er0.

# **Configuração**

## Commerce Web

Configurações > Parâmetros  > Parâmetros Gerais

Configurar o limite de parcelas permitido para o pagamento do depósito em conta corrente e confirmar.

#

![](/images/2022/07/Deposito_Parcelado02.png)

## Totali Backoffice

Principal > Usuários > Cadastro

O operador de caixa deve possuir a permissão 0452. Utilize a opção de busca para localizar e marcar a permissão.

![](/images/2022/07/Permissao-0452.png)

#

# **Utilização**

## Totali PoS

F5  – Funções > F4 – Recebimento > Função 402  – Depósito em Conta Corrente

O número da função pode variar de acordo com o cliente mas estar sempre dentro no menu F4 Recebimento. Também pode ser acesso digitando a número da função diretamente na tela inicial, no mesmo campo onde é inserida a referência do produto.

![](/images/2022/07/PoS_DepositoCC_01.png)

- Escolha a opção G – C/C

![](/images/2022/07/PoS_DepositoCC_02.png)

- Selecione o cliente pela opção F11 – Cliente, fazendo a busca pelo nome, cnpj ou cpf, ou insira o número do documento do cliente diretamente no campo [Cliente];
- Em [Documento] insira uma breve descrição da operação;
- Em [Valor depositado] insira o valor desejado.

![](/images/2022/07/PoS_DepositoCC_03.png)

- Faça a autorização inserindo usuário e senha do operador.

![](/images/2022/07/PoS_DepositoCC_04.png)

- - Selecione a forma de pagamento entre [C – Crédito via TEF] e [M – Cartão de Crédito] manual

![](/images/2022/07/PoS_DepositoCC_05.png)

- Insira o número de parcelas dentro do limite estabelecido previamente no Totali Commerce Web.

![](/images/2022/07/PoS_DepositoCC_06.png)

- Confira as informações para prosseguir

![](/images/2022/07/PoS_DepositoCC_07.png)

- Prossiga para as opções de TEF ou insira as informações do cartão manual para finalizar a operação.

![](/images/2022/07/PoS_DepositoCC_08.png)

![](/images/2021/09/LogoGesti.png) [2021106272](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2021106272)
