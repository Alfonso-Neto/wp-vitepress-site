---
title: Totali Pos Pro – Vale-Presente Próprio
date: '2024-11-06'
description: 'Totali Commerce: A partir da versão 6.7 | Totali Pos Pro: Versão 1r35
  O Vale-Presente pode ser emitido com numeração automática impresso na impressora
  não fiscal ou personalizado, ou seja, no formato de cartão com numeração e código
  de barras previamente impresso.'
categories:
- Documentação
- Totali PoS Pro
tags:
- PoS Pro
- Vale-Presente
- Vale-Presente Próprio
slug: totali-pos-pro-vale-presente-proprio
featured_image: ''
---

**Totali Commerce: A partir da versão 6.7 | Totali Pos Pro: Versão 1r35**

O Vale-Presente pode ser emitido com numeração automática impresso na impressora não fiscal ou personalizado, ou seja, no formato de cartão com numeração e código de barras previamente impresso.

# **Configuração**

## Totali Config

Crie uma corrente geral para receber os valores oriundos do Vale-Presente. Essa conta será usado em todos os clientes e em todas as filais.

Acesse: Parceiros > Conta Corrente, clique no ícone [Novo registro], informe o nome e grave a configuração.

![](/images/2024/10/Config_Cria_CC_Vale-Presente.png)

Defina a conta corrente criada como a conta padrão para Vale-Presente.

![](/images/2024/10/Config_Seleciona_CC_Vale-Presente.png)

## Painel de Configuração

Acesse Administração > Configurações > IMPRESSÃO

na opção [VALE-PRESENTE], defina a forma de controle de emissão automática marcando a opção [Gerar automaticamente a numeração e impressão do Vale-Presente?]. Caso queira utilizar Vale-Presente personalizado, deixe a opção desmarcada para utilizar a numeração manual impressa no cartão.

![](/images/2024/10/Vale_Presente01.png)

![](/images/2024/10/Vale_Presente02.png)

# **Utilização**

## Totali Pos Pro

### Gerar Vale-Presente Automático

Acesse F5 FUNÇÕES > F9 ATENDIMENTO > 308 Gerar Vale-Presente ou digite F308 e pressione [ENTER].

![](/images/2024/10/Pos_Pro_Vale_Presente01.png)

Com a opção para gerar numeração automaticamente ativada, informe o nome do beneficiado (Opcional), informe o valor do Vale-Presente e clique em [CONFIRMAR].

![](/images/2024/11/Vale_Presente03.png)

Selecione a forma de pagamento e clique em [FINALIZAR]

![](/images/2024/11/Vale_Presente04.png)

Ao finalizar a operação, será impresso um comprovante para ser entregue ao cliente

![](/images/2024/11/Vale_Presente05.png)

### Gerar Vale-Presente Manual

Acesse F5 FUNÇÕES > F9 ATENDIMENTO > 308 Gerar Vale-Presente ou digite F308 e pressione [ENTER].

Com a opção para gerar numeração automática desativada, o usuário deverá informar um número manualmente, conforme seu controle interno aplicado no Vale-Presente Personalizado. Informe o nome do beneficiado (Opcional), o valor desejado e clique em [CONFIRMAR].

Essa opção não gerará nenhuma impressão, visto que o controle será feito pela numeração/código de barras previamente impresso no cartão personalizado.

![](/images/2024/11/Vale_Presente06.png)

Prossiga e finalize conforme já demonstrado acima.

### Consultar Vale-Presente Automático

Acesse F5 FUNÇÕES > F9 ATENDIMENTO > 309 Consultar Vale-Presente ou digite F309 e pressione [ENTER].

Informe o número do Vale-Presente impresso no comprovante (inclusive os “zeros” à esquerda) ou o número impresso no Vale-Presente personalizado e clique em [CONFIRMAR]. Se possuir um leitor, faça o escaneamento do código de barras impresso no comprovante.

O valor disponível para uso aparecerá na tela ou mensagem informativa de que o mesmo já foi utilizado. Clique em [ESC VOLTAR] para sair da tela de consulta.

![](/images/2024/11/Vale_Presente06-1.png)

### Consultar Vale-Presente Manual

Acesse F5 FUNÇÕES > F9 ATENDIMENTO > 309 Consultar Vale-Presente ou digite F309 e pressione [ENTER].

Informe o número do Vale-Presente impresso no cartão ou faça o escaneamento do código de barras para obter o valor disponível. Caso o mesmo já tenho sido utilizado, será exibida mensagem informativa.

![](/images/2024/11/Vale_Presente07.png)

### Uso do Vale-Presente

O Vale-Presente é impessoal, portanto, pode ser utilizado por qualquer portador. Inicie uma operação de venda com cliente informado ou ao consumidor, insira os produtos e clique em [FINALIZAR].

O Vale-Presente estará entre os meios de pagamento disponíveis, assim como dinheiro, cartões, etc.

![](/images/2024/11/Uso_Vale_Presente01.png)

![](/images/2024/11/Uso_Vale_Presente02.png)

![](/images/2024/11/Uso_Vale_Presente03.png)

Após finalizar a operação de venda, será impresso o documento fiscal seguido de um novo Vale-Presente com o valor restante no caso de uso parcial.

![](/images/2024/11/Uso_Vale_Presente04.png)

![](/images/2024/11/Uso_Vale_Presente05-300x293.png)

No caso de utilização de Vale-Presente Manual (personalizado) de forma parcial, o cliente continua com o mesmo cartão com o saldo ainda não utilizado.

### Ressarcimento de Vale-Presente

Acesse o menu [F5 FUNÇÕES] > NUMERÁRIOS e selecione opção [Ressarcimento de Vale-Presente], ou na tela inicial, digite  para acessar a tela de ressarcimento.

![](/images/2024/11/Ressarcimento-de-Vale-Presente-01-1.png)

Faça a leitura do código de barras ou informe manualmente o código impresso no Vale-Presente para finalizar o ressarcimento.

![](/images/2024/11/Ressarcimento-de-Vale-Presente-02.png)
