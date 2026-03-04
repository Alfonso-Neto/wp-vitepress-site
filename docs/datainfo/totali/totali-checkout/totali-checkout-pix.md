---
title: Totali Checkout – PIX
date: '2020-11-18'
description: Totali Checkout – Versão 5.8B r09 |  Possibilidade de utilizar
  PIX no Totali Checkout.
categories:
- Totali Checkout
tags:
- Pix
slug: totali-checkout-pix
featured_image: ''
---

**Totali Checkout – Versão 5.8B r09**|  Possibilidade de utilizar **PIX** no Totali Checkout.

# **Pré-Requisitos**

- Disponível para versões 6.0, 6.0E e 6.0F do Totali Commerce;

- Necessário atualização do banco dados para última release das versões acima;

- Necessário atualização do Totali Checkout para versão 5.8B r09 ou superior.

O cliente deve solicitar junto ao seu banco a chave do PIX que será utilizado no SITEF.

Ao fazer essa solicitação será liberado o ID do PIX a ser utilizando no cadastro  do PPS no SITEF.

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Credenciamento_pix.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Credenciamento_pix.png)

# **Configuração**

## **SITEF**

Necessário atualizar/instalar os módulos do SITEF:

- CardSE (Client Modular)

- - [Download CardSE – SiTef 5](https://www.softwareexpress.com.br/distri/aplicativos/cardse.zip)

- - [Download CardSE – Sitef 7](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/cardse.zip)

- Client SITEF

- - [Download CliSiTef  Windows 32](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/clisitefwin32.zip)

- - [Download CliSiTef  Windows 64](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/clisitefwin64.zip)

- - [Download CliSitef Linux 32](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/linuxclisitef.zip)

- - [Download CliSitef Linux 64](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/linuxclisitef64.zip)

Após download do CardSE, descompactá-lo.

O arquivo **CardSE_PIX_Guia de Instalação.pdf** refere-se ao manual de configuração. Mantenha-o aberto para prosseguir.

Ideal que seja feita uma leitura do manual, dispensando atenção para os seguintes pontos:

1. Cadastrar PSP Recebedor – Página 3

2. Configurar PIX no módulo CardSE – Página 11

3. Efetuar carga de tabelas – Página 16

4. Verificar configuração do CliSiTef.in – Página 18, itens 11.1.1 e 11.1.2

4. Configurar o arquivo ClienteTrn.ini – Página 20

[BOTOES_HABILITADOS]
btCarteirasDigitais=1

## **Totali Config –Cartões**

TTConfig > Vendas > Caixa > Cartões

Cadastrar um cartão chamado [ ***CARDSE*** ].

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/cadastroCartao.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/cadastroCartao.png)

| Conferir nos planos de pagamento cadastrados, se existe a necessidade de adicioná-lo e se existe plano de pagamento com meio de pagamento [ ***TEF*** ].

É necessário gerar carga de dados para o Totali Checkout, para envio do novo cartão.

## **Totali Checkout – TEF**

F5> Outros(f8) > Outras funções > Configurações > TEF

Certifique-se de que esteja configurado o uso de TEF na estação.

Conferir se os itens destacados estão configurados.

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/confcheckout.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/confcheckout.png)

# **Utilização**

Ao finalizar uma venda com PIX, escolher a forma de pagamento [ ***TEF***] e, em seguida, [***7 – Carteiras Digitais*** ].

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/venda_pix1.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/venda_pix1.png)

Escolher a carteira digital [ ***PIX*** ].

[![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/venda_pix2.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/venda_pix2.png)

Selecionar [ ***QR Code do Estabelecimento*** ].

[![](/images/2020/11/venda_pix3.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/venda_pix3.png)

Solicite ao cliente fazer a leitura do QR CODE gerado pelo SITEF.

[![](/images/2020/11/venda_pix4.png)](http://docs.eme4.inf.br/wp-content/uploads/2020/11/venda_pix4.png)

Após a leitura e aprovação da transação, o Cupom Fiscal/Nota Fiscal será gravado e feita a impressão do comprovante.
