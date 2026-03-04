---
title: Totali PoS – Produtos em Promoção
date: '2020-04-03'
description: Totali PoS – Versão 15.oF | Promoção com quantidade mínima de produtos.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Promoções
slug: totali-pos-produtos-em-promocao
featured_image: ''
---

**Totali PoS – Versão 15.oF**| Promoção com **quantidade mínima** de produtos.

| Totali Commerce – Versão 6.0 (ou superior)

# **Configuração**

## **Promoções**

Principal > Produtos > Preços > Promoções

Ao cadastrar a promoção no Totali Backoffice, o produto já pode ser vendido no Totali PoS.

Na tela [ ***Promoções***], clicar em [***Novo*** ], selecionar um produto e informar:

- [ ***Quantidade Mínima*** ]: Cliente precisa comprar, no mínimo, 3 unidades do produto para usufruir da promoção.
- [ ***Tabela de Preços*** ]: A promoção pode ser para uma tabela de preços específica ou para todas.
- ***[Quantidade Disponível***]: Se informado um valor, o valor promocional valerá apenas até esgotar essa quantidade. Pode ser vendida quantidade acima do disponível. Para isso deve ser ativado o parâmetro [USAPRECPMACIMAPER] no Commerce Web. Veja detalhes abaixo nas configurações do Commerce Web.
- [ ***Promoção*** ]: Valor promocional do item.
- [ ***Validade*** ]: Defina uma data inicial e final da promoção.
- [ ***Plano de Pagamento*** ]: Selecione um plano caso a promoção seja para uma condição de pagamento específica.
- [ ***Filial*** ]: Selecione uma filial caso a promoção seja para uma filial específica.
- [ ***% de Desconto***]: Ao invés de definir um preço promocional, pode ser aplicado um percentual sob o valor de tabela.
- [ ***Aceita Desconto?***]: Selecione a opção [Conforme Configuração]

![](/images/2020/04/Cadastro-de-Promocoes-Backoffice.png)

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘USAPRECPMACIMAPER‘ – Utiliza Preço promocional acima da quantidade disponível quando possuir saldo a ser utilizado?**]  para que, ao exceder a quantidade disponível em promoção, o item excedente também receba o valor promocional. Com o parâmetro desativado, nenhum item receberá valor promocional, caso a quantidade seja acima da quantidade disponível.

![](/images/2020/04/Parametro-Preco-Promocional.png)

# **Utilização – Quantidade Mínima**

No Totali PoS, o produto em promoção pode ser passado em sequência ou até mesmo intercalando com outros produtos.

A promoção só terá efeito a partir do momento em que o terceiro produto for passado, não importando a ordem.

Repare que ao passar o item “11167955” pela terceira vez, a promoção tem efeito aparecendo o valor do desconto da promoção na tela [ ***Meio de Pagamento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/04/promocao.gif)

# **Utilização – Quantidade Disponível**

Será validada sempre a quantidade disponível em promoção para aplicação dos valores. Após zerar, os valores voltam para o preço de tabela.

![](/images/2020/04/PoS-Item-em-Promocao.png)

![](/images/2021/09/LogoGesti.png) [20230111655](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=20230111655)
