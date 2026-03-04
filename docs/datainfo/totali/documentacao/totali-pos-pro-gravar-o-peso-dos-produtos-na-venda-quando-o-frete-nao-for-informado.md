---
title: Totali Pos Pro – Gravar o peso dos produtos na venda quando o frete não
  for informado
date: '2025-04-24'
description: 'Totali Commerce: A partir da versão 6.7r07 Essa parametrização visa
  possibilitar a gravação em banco de dados, das informações de peso do produto quando
  o mesmo tiver valores informados no cadastro.'
categories:
- Documentação
- Totali PoS Pro
tags:
- Grava peso bruto
- Grava peso bruto e líquido sem frete
- Grava peso líquido
slug: totali-pos-pro-gravar-o-peso-dos-produtos-na-venda-quando-o-frete-nao-for-informado
featured_image: ''
---

**Totali Commerce: A partir da versão 6.7r07**

Essa parametrização visa possibilitar a gravação em banco de dados, das informações de peso do produto quando o mesmo tiver valores informados no cadastro.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[‘PERM_GRAVAR_PESO_SF‘ – Permite gravar o peso dos produtos na venda mesmo quando o frete não for informado?**]  para que , ao ser realizada uma operação de venda sem frete, os valores de peso líquido e peso bruto sejam gravados na tabela [TT_VEV], colunas  e .

![](/images/2025/04/Parametro_Grava_Peso.png)

# **Utilização**

## Totali Pos Pro

Quando um produto possuir valores informados de peso no seu cadastro, conforme imagem abaixo, ao ser vendido, esses valores serão gravados no banco de dados.

![](/images/2025/04/Produto_com_Peso_Informado.png)

![](/images/2025/04/Banco_Grava_Pesos.png)

![](/images/2025/02/Importante.png)

O padrão do sistema será sempre o parâmetro desativado e, nesse caso, o funcionamento fica assim:

- Operação de venda sem frete, as colunas recebem valor “zero”
- Operação de venda com frete, as colunas gravam os valores dos pesos de acordo com o cálculo da quantidade.

![](/images/2021/09/LogoGesti.png) [2024035407](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2024035407)
