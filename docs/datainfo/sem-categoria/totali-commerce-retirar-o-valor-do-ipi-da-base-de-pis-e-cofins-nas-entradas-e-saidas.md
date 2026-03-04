---
title: Totali Commerce – Retirar o Valor do IPI da Base de PIS e COFINS nas
  Entradas e Saídas
date: '2023-09-22'
description: 'Totali Commerce: A partir da versão 6.3 r4 – Totali Totali PoS:
  A partir da versão 15.3 r6 Essa parametrização atende a LEI Nº 14.592, DE 30 DE
  MAIO DE 2023. Empresas não enquadradas no regime fiscal Simples para Entradas de
  Mercadorias Definidas no Totali Config (Outros > Filiais > (Aba) Geral) para
  destacar IPI nas … Ler mais'
categories:
- Sem categoria
tags: []
slug: totali-commerce-retirar-o-valor-do-ipi-da-base-de-pis-e-cofins-nas-entradas-e-saidas
featured_image: ''
---

**Totali Commerce: A partir da versão 6.3 r4 –Totali Totali PoS: A partir da versão 15.3 r6**

- Essa parametrização atende a [LEI Nº 14.592, DE 30 DE MAIO DE 2023.](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14592.htm)
- Empresas não enquadradas no regime fiscal Simples para Entradas de Mercadorias
- Definidas no Totali Config (Outros > Filiais > (Aba) Geral) para destacar IPI nas operações de venda.

# **Configuração**

## Totali Commerce Web

O parâmetro **[PISCOF_SEMIPIENTRADA‘, ‘Retirar o valor do IPI da Base de PIS/COFINS nas entradas/compras?**], será ativado na atualização do Banco de Dados, sendo esse o comportamento padrão para atender à legislação. Parâmetro definido como Geral.

![](/images/2023/09/Parametro-Retira-ipi-Entradas.png)

O parâmetro **[PISCOF_SEMIPISAIDA’, Retirar o valor do IPI da Base de PIS/COFINS nas saídas?**], será ativado na atualização do Banco de Dados, sendo esse o comportamento padrão para atender à legislação. Parâmetro definido como Geral.

![](/images/2023/09/Parametro-Retira-ipi-Saidas.png)

# **Utilização**

## Totali PoS

Nas operações de NFC-e e NF-e com produtos tributados com IPI, a a base de Pis e Confins será calculada considerando somente o valor do item, excluindo o IPI.

Exemplo: Produto com preço de venda R$ 2,99 + 10% IPI

![](/images/2023/09/Produto-com-IPI-01.png)

![](/images/2023/09/Produto-com-IPI-02.png)

Ao ser inserido em uma operação de venda, a base de Pis e Cofins será calculada sob o valor de R$ 2,99, embora a operação de venda seja no total de R$ 3,29.

![](/images/2023/09/Venda-Produto-com-IPI.png)

Observe que a base de Pis e Cofins foi calculado somente sob o valor do produto.

![](/images/2023/09/xml-valor-pis-cofins.png)

## Totali Backoffice

Principal > Compras > Registro

Nos registros de notas com produtos tributados com IPI, a a base de Pis e Confins será calculada considerando somente o valor do item, excluindo o IPI.

![](/images/2023/09/Registro-de-Compra-01.png)

![](/images/2023/09/Registro-de-Compra-02.png)

Na formação de preço pelo custo (Principal > Produtos > Preços > Formação pelo Custo), observe que o valor de Pis e Cofins somados (1,65% + 7,60%) de 9,25% é aplicado somente sob o valor de custo do produto de R$ 2,00, resultando em 2,00 x 9,25% = R$ 0,1850.

![](/images/2023/09/Formacao-de-Preco-pelo-Custo-2.png)

![](/images/2021/09/LogoGesti.png) [2023084658](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023084658)
