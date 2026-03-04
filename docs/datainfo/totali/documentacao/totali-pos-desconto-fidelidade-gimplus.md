---
title: Totali PoS – Desconto Fidelidade Gimplus
date: '2023-04-12'
description: Totali PoS – Versão 15.2 r0 – Totali Commerce – Versão
  6. 2 Configurações e utilização do programa de Fidelidade Gimplus, onde pode-se usar
  pontos acumulados como desconto na operação de venda.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Gimplus
- Programa de Fidelidade
slug: totali-pos-desconto-fidelidade-gimplus
featured_image: ''
---

**Totali PoS – Versão 15.2 r0 –Totali Commerce – Versão 6.2**

Configurações e utilização do programa de Fidelidade Gimplus, onde pode-se usar pontos acumulados como desconto na operação de venda.

# **Configuração**

## Totali WSMiddleware

Acesse a aba [Configurações por Empresa], duplo clique para abrir as configurações, acesse a aba [Integração] e em seguida, selecione a aba [GIMPLUS]. Preencha os dados com as informações abaixo e clique em [Salvar].

**IMPORTANTE: Os dados podem sofrer alterações. Caso haja erro na comunicação, entre em contato com o cliente.**

**URL Base API:** https://hmlconsultagimplus.gimba.com.br

**Client ID:** 306CFB62-2AA8-4989-AD16-422F19845C20

**Client Secret:** 02000000A7F827DEE66C55CB47F4BC3C5841AB87D25992312839DF125CFA5148

![](/images/2023/04/Gimba-Integracao-API.png)

Acesse a aba [Integração] e em seguida, selecione a aba [GIMPLUS]. Marque a opção [Ativada], defina o tempo de integração com a base do Commerce e clique em [Salvar Configurações].

![](/images/2023/04/Gimba-Integracao-Dados.png)

## Totali Commerce Web

Ativar o parâmetro **[‘ATIVAR_FIDELIDADE‘, ‘Ativar a comunicação com o serviço de fidelidade no PoS?**], para que sejam validadas as condições exigidas para a exibição do post-it de alerta de pontos e o uso do desconto na operação de venda.

![](/images/2023/04/Parametro-Fidelidade.png)

# **Utilização**

## Totali PoS

Na tela de detalhes de pagamento, foi adicionado um campo onde o operador poderá informar o percentual de desconto do programa de fidelidade. O percentual máximo permitido, previamente definido, já virá preenchido e poderá ser modificado pelo operador.

Para que o desconto seja utilizado, as duas condições abaixo devem ser atendidas.

- Valor mínimo da operação, desconsiderando eventual frete, deve ser de R$ 20,00
- Pontuação mínima acumulada no cadastro do cliente deve ser de 4.000.

Inicie a operação informando o cliente e em seguida, insira os produtos normalmente. Se o cliente possuir a quantidade de pontos mínima (4.000) acumulada no programa de fidelidade GIMPLUS e a operação for igual ou maior que R$ 20,00, será exibido um Post-it de alerta na tela de Meios de Pagamento.

![](/images/2023/04/Gimba-Post-it-Alerta-Fidelidade.png)

Selecione o [Meio de Pagamento], o Plano de Pagamento e em seguida, acesse [F10 Detalhes] para informar o percentual de desconto que será utilizado na operação.

![](/images/2023/04/Fidelidade-Detalhes-do-Pagamento.png)

Mantenha o percentual máximo permitido na operação ou altere conforme acordado com o cliente, o qual pode decidir se quer e qual percentual utilizar como benefício. Quanto maior o desconto, mais pontos serão utilizados e deduzidos do seu cadastro.

![](/images/2023/04/Fidelidade-Detalhes-do-Pagamento-II.png)

Finalize a operação clicando em [F12 Confirma].

![](/images/2023/04/Fidelidade-Finaliza-1.png)

![](/images/2021/09/LogoGesti.png) [2022113113](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2022113113)
