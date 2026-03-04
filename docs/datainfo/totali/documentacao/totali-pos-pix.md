---
title: Totali PoS – Pix
date: '2020-11-20'
description: Totali PoS com pagamento através do Pix.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Pix
slug: totali-pos-pix
featured_image: ''
---

Totali PoS com pagamento através do Pix.

# **Pré-Requisitos**

Disponível para versão 6.0, 6.0E e 6.0F do Commerce;
Necessário atualização do banco de dados para última release das versões acima;
Necessário atualização do POS para versão 15.0L r02 ou superior.

Cliente deve solicitar junto ao seu banco a [ ***Chave Pix*** ] que será utilizada no Sitef.

Ao fazer essa solicitação será liberado o [ ***Id do Cliente no Pix*** ] que será utilizando no cadastro  do PPS no Sitef.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/Credenciamento_pix.png)

# **Configuração**

## **Sitef**

Necessário a atualização/instalação dos módulos abaixo do Sitef:

- Cardse (Client Modular) – Verificar a versão do Sitef do cliente.
  - [Download CardSE – Sitef 5](https://www.softwareexpress.com.br/distri/aplicativos/cardse.zip)
  - [Download CardSE –](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/cardse.zip) [Sitef 7](https://www.softwareexpress.com.br/distri/aplicativos/vrs6/cardse.zip)

Após download, descompactar o CardSE.

Abra o manual de configuração [ **CardSE_PIX_Guia de Instalação.pdf** ] para prosseguir.

Ideal que seja feita uma leitura de todo o manual, sendo estes os pontos mais importantes:

1. Cadastrar o PSP Recebedor – Página 3;
2. Configuração do PIX no módulo CardSE – Página 11;
3. Carga de tabelas – Página 16;
4. Verificar configuração do CliSiTef.in – Página 18, item 11.1.1 e Ite 11.1.2.

## **Totall**

### **Cartões**

TTConfig > Vendas > Caixa > Cartões

Cadastrar o cartão  [ **CARDSE** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/cadastroCartao.png)

Conferir se existe a necessidade de adicionar o cartão [ **CARDSE** ] nos planos de pagamentos cadastrados.
Conferir se existe o meio de pagamento [ **T.E.F** ] nos planos de pagamentos cadastrados.

### **Habilitar QRCode no TEF**

TTConfig > Outros > Filiais

Nas abas [ ***Totall POS***], [***TEF***], configurar o campo [***Comandos adicionais a serem enviados nas operações***] com** DevolveStringQRCode=1**.

O campo deve conter, obrigatoriamente, “{}”.
Ex.: {ValorIncluiTaxa=-1;ItemMenuIdentificado=1;DevolveStringQRCode=1};

Fazer uma carga no POS para receber as novas configurações.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/paramConfig.png)

# **Utilização**

## **Totall PoS**

Na abertura do Totall PoS será feita a carga de tabelas do TEF para poder utilizar o Pix.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/CARGAtABELAS.png)

Ao realizar uma venda com o Pix, no meio de pagamento, selecionar [ ***X –Carteira Digital*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/CARTEIRADIGITAL.png)

Informar [ ***Valor*** ] a ser pago com o Pix.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/meiopagamento.png)

Após confirmação será exibido o QRcode para que o cliente faça a leitura através do seu smartphone.

**Limpar o cache do navegador** caso o QRCode fique desproporcional ou sobreposto.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/pagamento.png)

Após a **leitura e aprovação da transação**, o cupom/nota serão gravados e será feita a impressão do comprovante.

### **Fechamento de Caixa**

No fechamento de caixa será mostrada a opção [ ***Carteira Digital*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/11/fechacaixa.png)
