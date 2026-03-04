---
title: BR Conselhos – Financeiro – Base de cálculo de multa
date: '2022-10-16'
description: Base de cálculo de multa
categories:
- _Índice Documentação
- BR Conselhos
- BRC
- Financeiro
- Qualidade
- Versão 03
tags: []
slug: br-conselhos-financeiro-base-de-calculo-de-multa
featured_image: ''
---

**Base de cálculo de multa**

**Introdução**

Está artigo irá tratar sobre o cálculo de multa sobre títulos a receber vencidos.
Por padrão, o sistema realiza o cálculo da multa sobre o valor bruto do título acrescido de Mora.
Essa base de cálculo poderá ser parametrizada, a partir da configuração de parâmetro, o qual contará com
duas opções de cálculo, podendo ser configurado o cálculo sobre o **valor bruto ou sobre o valor bruto +**
**Mora.**
O detalhamento poderá ser verificado no decorrer do artigo, com seus devidos exemplos e explicações.

**Parametrização**
O parâmetro “Base de Cálculo” pode ser configurado no seguinte local do sistema:

**Caminho Parâmetro**

**Interno >> Parâmetros >> Financeiro >> Parâmetros do Módulo Financeiro>>Contas a Receber**

[![](/images/2022/10/2022-10-16_19h01_05.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_19h01_05.png)

**Opções Parâmetro**
• Valor Bruto + Mora – A multa sobre títulos vencidos será calculada com base no valor
bruto + Mora do título.

Exemplo ilustrativo, lembrando que o grid de consulta da posição financeira pode variar de acordo com as parametrizações de visualização de cada conselho:

**Valor Bruto:** R$ 1000,00
Correção (Mora): R$ 23,60
Multa 10%: R$ 102,36 – Aplicada sobre o valor bruto + correção.

[![](/images/2022/10/2022-10-16_20h08_24.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h08_24.png)

Este parâmetro quando configurado, independente da opção selecionada, irá incidir sobre o cálculo em todos
os locais do sistema onde houver cálculo de multas para títulos vencidos.

Abaixo alguns exemplos
Emissão de Boletos – Acesso Externo
• Valor Bruto + Mora

![](/images/2022/10/2022-10-16_20h10_26.png)

**Renegociação Simplificada**
• Valor Bruto + Mora

[![](/images/2022/10/2022-10-16_20h12_32.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2022-10-16_20h12_32.png)

• Em caso de dúvidas sobre a funcionalidade demonstrada, favor entrar em contato com a nossa equipe
de atendimento.
