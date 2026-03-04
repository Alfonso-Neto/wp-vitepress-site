---
title: Totali Pos Pro – Imprimir Confissão de Dívida
date: '2026-01-26'
description: 'Totali Commerce: A partir da versão 6.9r02 Essa parametrização visa
  possibilitar ao usuário configurar as condições para impressão ou não de nota promissória
  nas vendas para pessoa física e meio de pagamento carnê.'
categories:
- Documentação
- Totali
- Totali Commerce Web
tags:
- Confissão de Dívida
- Imprimir Confissão de Dívida
slug: totali-pos-pro-imprimir-confissao-de-divida
featured_image: ''
---

**Totali Commerce: A partir da versão 6.9r02**

Essa parametrização visa possibilitar ao usuário configurar as condições para impressão ou não de nota promissória nas vendas para pessoa física e meio de pagamento carnê.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais,  Filial ou ECF.

Ativar o parâmetro **[‘IMP_CONFIDIVIDA_CONF’ – Define se imprime confissão dívida: P (Perguntar), N (Não imprimir), A (Imprimir automaticamente)’**]  e definir as condições, dentro das opções possíveis.

**A (Imprimir automaticamente)**– Quando atendidas as condições, será impressa a Confissão de Dívida no final do cupom;

**P (Perguntar)** – No final da operação de venda, será exibida uma mensagem perguntando se o operador quer imprimir a Confissão de Dívida;

**N (Não imprimir)** – Nunca irá imprimir a Confissão de Dívida.

## Condições:

Para que seja impressa a Confissão de Dívida no final da operação de venda, são necessárias duas condições:

- Venda para cliente pessoa física
- Meio de Pagamento [Carnê]

---

![](/images/2025/02/Importante.png)

O **padrão** do sistema será sempre o parâmetro definido como**[A – Automaticamente]**, ou seja, atendidas as condições para tal, sempre será impressa a Confissão de Dívida no final do cupom.

---

# **Utilização**

## Totali Pos Pro

Com o parâmetro no padrão do sistema (definido como **[A – Automaticamente]**), ao final da operação, será impressa a

Confissão de Dívida.

![](/images/2026/01/Parametro_Confissao_de_Divida_A.png)

![](/images/2026/01/Venda_Confissao_de_Divida_A.png)

No final da impressão, constará o cupom fiscal, seguido do Termo de Confissão de Dívida para conferência e assinatura do cliente.

![](/images/2026/01/Venda_Confissao_de_Divida_A2.png)

Com o parâmetro do sistema (definido como **[P – Perguntar]**, ao final da operação, será exibida uma mensagem pedindo confirmação para imprimir ou não a Confissão de Dívida.

![](/images/2026/01/Venda_Confissao_de_Divida_P.png)

No final da impressão, constará ou não, a Confissão de Dívida para conferência e assinatura do cliente, dependendo da escolha feita.

![](/images/2026/01/Venda_Confissao_de_Divida_P2.png)

Com o parâmetro do sistema (definido como **[N – Não imprimir]**, ao final da operação, não será impressa a Confissão de Dívida.

![](/images/2026/01/Venda_Confissao_de_Divida_N.png)

![](/images/2021/09/LogoGesti.png) [2025052851](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025052851)
