---
title: Totali PoS – Venda de Produto com Quantidade Múltipla
date: '2023-07-17'
description: 'Totali Commerce: Todas as versões. Novos recursos a partir da versão
  6. 2  Alguns produtos são mensurados pelas suas unidades de medida, como por exemplo
  um piso que deve ser vendido por metro quadrado. Essa rotina permite informar o
  valor múltiplo para venda da quantidade em metros quadrados.'
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Quantidade Múltipla
slug: totali-venda-de-produto-com-quantidade-multipla
featured_image: ''
---

**Totali Commerce: Todas as versões. Novos recursos a partir da versão 6.2**

Alguns produtos são mensurados pelas suas unidades de medida, como por exemplo um piso que deve ser vendido por metro quadrado. Essa rotina permite informar o valor múltiplo para venda da quantidade em metros quadrados.

# **Configuração**

## Totali Backoffice

Produtos > Cadastro > (Guia) Grade > (subguia) Itens

Informe na coluna [Quantidade Múltipla} a unidade mínima de compra do produto.

![](/images/2023/07/Cadastro-Produto-Quantidade-Multipla.png)

## Totali Config

Outros > Ambiente > Produto

Habilitar a opção [Arredonda múltiplo] para que o cálculo da quantidade múltipla seja feito e seja feita a sugestão correta quando for digitado um valor inválido.

![](/images/2023/07/Config-Arredonda-Multiplo.png)

# **Utilização**

## Totali Order Desktop

Produtos com Quantidade Múltipla, ao serem inseridas em um DAV, têm validações que impedem que quantidades incorretas sejam inseridas e alertam o usuário para o correto preenchimento. A inserção dos produtos, tanto diretamente no grid da DAV, quanto via pesquisa, exibem uma coluna informativa que mostra a quantidade múltipla do item.

Na opção direta no grid, quando o usuário já possui a referência do item, quando for inserida uma quantidade menor, uma mensagem é exibida mostrando a quantidade múltipla correta e sugerindo o valor correto a ser aplicado.

Exemplo: Quant. Múltipla = 2. Tentativa de inserir quantidade = 1. Sistema sugere e insere quantidade = 2. Caso não confirme a ação clicando em [Não], vai inserir a quantidade mínima, que neste caso, seria 2(dois).

![](/images/2023/07/Multiplo-Menor.png)

Quando for inserida uma quantidade maior, uma mensagem é exibida mostrando a quantidade múltipla correta e sugerindo o valor correto a ser aplicado.

Exemplo: Quant. Múltipla = 2. Tentativa de inserir quantidade = 5. Sistema sugere e insere quantidade = 6. Caso não confirme a ação clicando em [Não], vai inserir a quantidade mínima, que neste caso, seria 2(dois).

![](/images/2023/07/Multiplo-Maior.png)

Na opção via pesquisa do item, quando o usuário não possui a referência, a quantidade correta sugerida só irá aparecer após o usuário clicar em [OK] para confirmar a inserção do item no DAV.

![](/images/2023/07/Multiplo-Menor-via-Pesquisa-01.png)

Exemplo: Quant. Múltipla = 2,32. Tentativa de inserir quantidade = 1. Sistema sugere e insere quantidade = 2,32. Caso não confirme a ação clicando em [Não], vai inserir a quantidade mínima, que neste caso, seria 2,32.

![](/images/2023/07/Multiplo-Menor-via-Pesquisa-02.png)

Quando for inserida uma quantidade maior, uma mensagem é exibida mostrando a quantidade múltipla correta e sugerindo o valor correto a ser aplicado.

Exemplo: Quant. Múltipla = 2,42. Tentativa de inserir quantidade = 4. Sistema sugere e insere quantidade = 4,84. Caso não confirme a ação clicando em [Não], vai inserir a quantidade mínima, que neste caso, seria 2.42(dois).

![](/images/2023/07/Multiplo-Maior-via-Pesquisa-02.png)

## Totali Order Web

Nesta opção, o usuário não terá a visão da Quantidade Múltipla do item de forma antecipada. Somente ao inserir o item será exibida a mensagem que o item possui essa característica e é informada a quantidade correta a ser inserida.

![](/images/2023/07/Multiplo-Order-Web-01.png)

![](/images/2023/07/Multiplo-Order-Web-02.png)

![](/images/2023/07/Multiplo-Order-Web-03.png)

## Totali Order PoS

As quantidades podem ser alteradas, no caso de resgate parcial do DAV. Caso algum valor não esteja de acordo, uma mensagem informativa será exibida para que seja feita a correção.

![](/images/2023/07/Multiplo-Resgate-PoS.png)

## Totali Delivery

Compras >> Distribuição de Cargas

A mercadoria será particionada de acordo com a quantidade múltipla total informada. A divisão de carga pode ser dividida em até 120 partes.

![](/images/2023/07/Multiplo-Delivery.png)

![](/images/2021/09/LogoGesti.png) [2023069012](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023069012)
