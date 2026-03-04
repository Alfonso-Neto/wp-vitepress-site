---
title: Totali Commerce – Retirar o Valor do ICMS Próprio da Base de PIS e COFINS
  nas Entradas e Saídas
date: '2024-08-27'
description: 'Totali Commerce: A partir da versão 6.7 r1 – Totali Totali PoS:
  A partir da versão 15.7 r0 IMPORTANTE: Para fazer uso desse benefício, consulte
  seu contador. Os parâmetros de sistema (PIS_S_ICMS_VEN / PIS_S_ICMS_COM), devem
  serem configurados de acordo com a necessidade do cliente.'
categories:
- Sem categoria
tags: []
slug: totali-commerce-retirar-o-valor-do-icms-proprio-da-base-de-pis-e-cofins-nas-entradas-e-saidas
featured_image: ''
---

**Totali Commerce: A partir da versão 6.7 r1 –Totali Totali PoS: A partir da versão 15.7 r0**

**IMPORTANTE**: Para fazer uso desse benefício, consulte seu contador.

Os parâmetros de sistema (PIS_S_ICMS_VEN / PIS_S_ICMS_COM), devem serem configurados de acordo com a necessidade do cliente.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[PIS_S_ICMS_COM’, ‘Retirar o valor do ICMS próprio da Base de PIS/COFINS nas entradas/compras?**], para que a alíquota de icms seja retirada da base de PIS e COFINS nos registros de compra.

Opções de uso: Geral / Filial / Série

![](/images/2024/07/Parametro-Retira-icms-da-Compra.png)

# **Utilização**

## Totali Backoffice

Principal > Compras > Registro

Em um registro de compra onde o produto tem custo de R$ 100,00 e uma alíquota de icms de 12%, a base do pis e cofins terá uma redução de R$ 12,00.

![](/images/2024/07/Regsitro-Compra-com-Reducao-do-icms-da-base-do-pis-e-cofins.png)

Na formação de preço pelo custo (Principal > Produtos > Preços > Formação pelo Custo. aba Custo de aquisição), observe que os percentuais de Pis e Cofins somados estão de acordo com o registro da nota (1,65% + 3% = 4,65%), assim como os valores (R$ 1,45 + R$ 2,64 = R$ 4,09).

![](/images/2024/07/Formacao-de-precos-pelo-custo-com-reducao-do-icms-da-base-de-pis-e-cofins.png)

## Totali Commerce Web

Ativar o parâmetro **[PIS_S_ICMS_VEN], ‘Retirar o valor do ICMS próprio da Base de PIS/COFINS nas saídas?**], para que a alíquota de icms seja retirada da base de PIS e COFINS nas operações de venda

Opções de uso: Geral / Filial / Série

![](/images/2024/07/Parametro-Retira-icms-da-Venda.png)

# **Utilização**

## Totali Pos

Nas operações de venda, NF-e ou NFC-e,  com o parâmetro [PIS_S_ICMS_VEN] ativo, o valor do ICMS será deduzido da base de cálculo do PIS e COFINS.

![](/images/2024/08/nf-e-retira-icms-da-base-do-pis-e-cofins-1.png)

![](/images/2024/08/xml-nf-e-retira-icms-da-base-do-pis-e-cofins-1.png)

As mesmas operações acima, com o parâmetro [PIS_S_ICMS_VEN] desativo, o valor do ICMS não será deduzido da base de cálculo do PIS e COFINS.

![](/images/2024/08/nf-e-nao-retira-icms-da-base-do-pis-e-cofins-1.png)

![](/images/2024/08/xml-nf-e-nao-retira-icms-da-base-do-pis-e-cofins.png)

![](/images/2021/09/LogoGesti.png) [2024055614](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2024055614)
