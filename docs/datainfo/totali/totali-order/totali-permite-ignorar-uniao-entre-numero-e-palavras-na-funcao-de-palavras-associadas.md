---
title: Totali Backoffice & Order – Permite ignorar união entre número e
  palavras na função de palavras associadas
date: '2022-12-22'
description: Totali Backoffice e Totali Order Desktop – Versão 6.1G  Possibilita
  fazer a pesquisa de produtos na base do Commerce com palavras e expressões individualizadas,
  ampliando as possibilidades de busca quando o usuário não tem a informação mais
  exata do cadastro do produto.
categories:
- Totali
- Totali Backoffice
- Totali Order
tags:
- Concatenação
- Ignora concatenação
slug: totali-permite-ignorar-uniao-entre-numero-e-palavras-na-funcao-de-palavras-associadas
featured_image: ''
---

**Totali Backoffice e Totali Order Desktop – Versão 6.1G**

Possibilita fazer a pesquisa de produtos na base do Commerce com palavras e expressões individualizadas, ampliando as possibilidades de busca quando o usuário não tem a informação mais exata do cadastro do produto.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

O parâmetro **[IGNJNUMPLV’, ‘Permite ignorar união entre número e palavras na função de palavras associadas?**] vem por padrão** ativado** para que a opção “Ignora concatenação” seja exibida na tela de busca de produtos no Backoffice e Order Desktop.

![](/images/2022/12/Ignorar-Concatenacao-01-1.png)

# **Utilização**

No Totali Backoffice ou no Totali Order Desktop, em todas as telas de pesquisa, seja produto ou grade, será exibida a opção de ignorar a concatenação na pesquisa. Essa funcionalidade é útil quando o usuário não tem certeza ou não lembra como o produto está cadastrado na base do Commerce.

Ao utilizar o campo [Palavras associadas ao produto] na pesquisa, a concatenação força a sequência exata dos dados informados ao fazer a pesquisa (padrão do sistema), ao passo que, ignorando a concatenação, será feita a busca considerando os termos ou palavras usados em qualquer ordem.

**Exemplo busca padrão:**

Informando os dados “540 PP”, a busca vai concatenar “540, PP, 540PP” e buscar por esses três termos na sequência no campo [DESCRIÇÃO] e depois em [ESPECIFICAÇÃO] e só trará resultado se os termos estivem nessa sequência.

![](/images/2022/12/Ignorar-Concatenacao-02-1.png)

**Exemplo marcando a opção “Ignora concatenação”:**

Informando os dados “540 PP”, a busca vai considerar “540 PP” ou “PP 540” independentemente da ordem informada, ampliando a assertividade da busca.

![](/images/2022/12/Ignorar-Concatenacao-03-1.png)

![](/images/2021/09/LogoGesti.png) [2022122835](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022038392)
