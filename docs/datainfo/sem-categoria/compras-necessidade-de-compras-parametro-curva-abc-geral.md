---
title: Compras – Necessidade de Compras – Parâmetro Curva ABC Geral
date: '2022-07-08'
description: EME4 – Versão 05.12.00 | Parâmetro Curva ABC Geral
categories:
- Sem categoria
tags: []
slug: compras-necessidade-de-compras-parametro-curva-abc-geral
featured_image: ''
---

**EME4 – Versão 05.12.00** | Parâmetro Curva ABC Geral

# **Curva ABC**

A **Curva ABC**, é um método de classificação de estoques, definindo os produtos de maior, média e menor relevância no faturamento.
A classificação é feita considerando seu valor, o faturamento do produto, seu percentual e o percentual acumulado, e a partir dos parâmetros de classificação configurados definir se o produto pertence ao grupo A, B ou C.

**Classe A:** produtos de maior faturamento, item de maior importância: 20% dos produtos representam 80% do valor do estoque.
**Classe B:** produtos com faturamento médio, 30% dos produtos representam a 15% do valor do estoque.
**Classe C:** produtos com baixo faturamento, 50% dos produtos representam 5% do valor de vendas.

Os Percentuais geralmente utilizados são: 80% do faturamento são produtos A, 15% do faturamento são produtos com classificação B e 5% do faturamento são produtos com classificação C.

# **Configuração**

Compras > Necessidade de Compras > Parâmetro Curva ABC Geral

![](/images/2022/07/1-1024x304.jpg)

**Início da Vigência:** Informar a Data a partir da qual a regra entrará em vigor.

**Estoque de Segurança (Em dias):** Informar a quantidade de dias que o sistema deve considerar para montar o *“Estoque Mínimo”*. O cálculo utilizado pelo sistema será: **Média de vendas diária x Estoque de segurança(dias) = Estoque Mínimo**.
Tendo assim a quantidade mínima do produto em estoque de segurança para que o produto não fique sem estoque.

**Intervalo Pedido – A:** Informar a periodicidade (em dias) em que são realizadas as compras para os produtos com a classificação A.

**Intervalo Pedido – B:** Informar a periodicidade (em dias) em que são realizadas as compras para os produtos com a classificação B.
**Intervalo Pedido – C:** Informar a periodicidade (em dias) em que são realizadas as compras para os produtos com a classificação C.

**Percentual:**Informar os percentuais que serão considerados pelo sistema para classificar os produtos de acordo com seu faturamento. Abaixo mostra uma configuração típica utilizada:
**Percentual de Classificação A:**  80%
**Percentual de Classificação B:** 15%
**Percentual de Classificação C:** 5%

**Fora de Linha Após:**Informar a quantidade de dias a ser considerada, para que após este período sem vendas do produto, o mesmo tenha sua situação alterada.
Caso o produto ainda tenha estoque e passe a quantidade de dias sem vender, a situação do produto é alterada para [**Fora de Linha**].
Caso o produto não tenha estoque e passe a quantidade de dias sem vender, a situação do produto é alterada para [**Inativo**]
Caso o produto seja vendido após exceder esse período, a situação do produto é alterada para [**Inativo/Fora de Linha**]. 
A alteração da situação do produto ocorre no momento da geração da Curva ABC no caso de uso [**Gerar Curva ABC/Necessidade de Compras**].

**Quantidade Mínima Sugestão de Compra:**Pode ser informado a quantidade mínima do produto que o sistema deve sugerir para compra. 
O cálculo utilizado pelo sistema é **Estoque Máximo – Estoque Atual = Quantidade Sugerida para Compra**. 
Caso a quantidade da *Sugestão de Compra* seja inferior á *Quantidade Mínima*, o sistema irá considerar esse parâmetro como a sugestão Mínima de Compras

***Almoxarifados Não Considerados Curva ABC**
Permite informar quais Locais de Estoque **não** deverão considerar a regra dos Parâmetros Curva ABC.

![](/images/2021/09/LogoGesti.png) 2022031211
