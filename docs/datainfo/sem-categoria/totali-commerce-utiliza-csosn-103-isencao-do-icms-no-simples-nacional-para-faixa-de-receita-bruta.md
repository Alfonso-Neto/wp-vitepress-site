---
title: Totali Commerce – Utiliza CSOSN 103 Isenção do ICMS no Simples Nacional
  para Faixa de Receita Bruta
date: '2024-01-19'
description: Totali Commerce Web Esta parametrização não altera o comportamento atual
  na geração de notas, tanto no Totali Commerce Web, quanto no Totali PoS, porque,
  por padrão, está desabilitado. Para ser usado, o parâmetro deve ser desabilitado
  e deve ser usado por empresas que não puderem emitir nota com o CSOSN 103. O que
  diz a legislação? … Ler mais
categories:
- Sem categoria
tags: []
slug: totali-commerce-utiliza-csosn-103-isencao-do-icms-no-simples-nacional-para-faixa-de-receita-bruta
featured_image: ''
---

Totali **Commerce Web**

Esta parametrização não altera o comportamento atual na geração de notas, tanto no Totali Commerce Web, quanto no Totali PoS, porque, por padrão, está desabilitado. Para ser usado, o parâmetro deve ser desabilitado e deve ser usado por empresas que não puderem emitir nota com o CSOSN 103.

- **O que diz a legislação?**

**103** – Isenção do ICMS no Simples Nacional para faixa de receita bruta. Serve somente para operações praticadas por optantes do Simples Nacional que são contemplados com a isenção concedida para a faixa de receita bruta nos termos da Lei Complementar n° 123 de 2006.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

**Desativar** o parâmetro**[‘ACEITA_CSOSN_103‘ – Utiliza CSOSN 103 (Isenção do ICMS no Simples Nacional para faixa de receita bruta)?**]  para que a emissão da NF-e, seja com o CSOSN 103. os clientes só podem usar de acordo com um valor determinado de faturamento e depende de legislação de cada Estado. Consulte seu contador em caso de dúvidas.

**IMPORTANTE**: O parâmetro abaixo, está, por padrão, ativado e para fazer uso da sua funcionalidade, precisa ser desativado.

![](/images/2024/01/Parametro-Aceita-csosn-103.png)

## Totali Totali Config

Outros > Filiais > Aba > Simples Nacional

Consulte seu contador para obter orientações quanto à essa possibilidade para saber se deve ou não habilitá-la.

![](/images/2024/01/Permite-credito-para-simples-nacional.png)

# **Utilização**

## Totali PoS

Com as condições determinadas pela legislação de seu Estado atendidas (vide abaixo), ao emitir um NF-e, o CSOSM dos itens, ficará assim:

- Empresa com regime tributário = Simples;
- Produto configurado como “Isento”;
- Parâmetro desativado;
- Filial com opção “Permite crédito para simples nacional” desativado.

![](/images/2024/01/Nota-CSOSN-103.png)

![](/images/2021/09/LogoGesti.png) [2024015675](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2024015675)
