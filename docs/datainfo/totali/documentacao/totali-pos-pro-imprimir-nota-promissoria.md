---
title: Totali Pos Pro – Imprimir Nota Promissória
date: '2025-07-28'
description: 'Totali Commerce: A partir da versão 6.9r02 Essa parametrização visa
  possibilitar ao usuário configurar as condições para impressão ou não de nota promissória
  nas vendas para pessoa física e meio de pagamento carnê.'
categories:
- Documentação
- Totali
- Totali PoS Pro
tags:
- Nota Promissória
- PoS Pro
slug: totali-pos-pro-imprimir-nota-promissoria
featured_image: ''
---

**Totali Commerce: A partir da versão 6.9r02**

Essa parametrização visa possibilitar ao usuário configurar as condições para impressão ou não de nota promissória nas vendas para pessoa física e meio de pagamento carnê.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais,  Filial ou ECF.

Ativar o parâmetro **[‘IMP_PROMISSORIA_CONF‘ – Define se imprime promissória: P (Perguntar), N (Não imprimir), A (Imprimir automaticamente.)**]  e definir as condições, dentro das opções possíveis.

**A (Imprimir automaticamente)**– Quando atendidas as condições, será impressa a Promissória no final do cupom;

**P (Perguntar)** – No final da operação de venda, será exibida uma mensagem perguntando se o operador quer imprimir a Promissória ;

**N (Não imprimir)** – Nunca irá imprimir Promissória.

## Condições:

Para que seja impressa a Promissória no final da operação de venda, são necessárias duas condições:

- Venda para cliente pessoa física
- Meio de Pagamento [Carnê]

---

![](/images/2025/02/Importante.png)

O padrão do sistema será sempre o parâmetro definido como **[A – Automaticamente]**, ou seja, atendidas as condições para tal, sempre será impressa a promissória no final do cupom.

---

# **Utilização**

## Totali Pos Pro

Com o parâmetro no padrão do sistema (definido como **[A – Automaticamente]**), ao final da operação, será impressa a Promissória.

![](/images/2025/07/Parametro-Imprime-Nota-Promissoria-A.png)

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-A.png)

No final da impressão, constará a Promissória para conferência e assinatura do cliente.

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-A-Cupom.png)

Com o parâmetro no padrão do sistema (definido como **[P – Perguntar]**, ao final da operação, será exibida uma mensagem pedindo confirmação para imprimir ou não a Promissória.

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-P.png)

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-A.png)

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-P-1.png)

No final da impressão, constará ou não, a Promissória para conferência e assinatura do cliente, dependendo da escolha feita.

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-P-Cupom.png)

Com o parâmetro no padrão do sistema (definido como **[N – Não imprimir]**, ao final da operação, não será impressa a Promissória.

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-N.png)

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-A.png)

No final da impressão, constará apenas o Termo de Confissão de Dívida.

![](/images/2025/07/Venda-Parametro-Imprime-Nota-Promissoria-N-Cupom.png)

![](/images/2021/09/LogoGesti.png) [2025052851](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025052851)
