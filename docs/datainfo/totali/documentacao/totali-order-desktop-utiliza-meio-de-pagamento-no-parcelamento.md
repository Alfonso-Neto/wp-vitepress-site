---
title: Totali Order Desktop – Utiliza Meio de Pagamento no Parcelamento
date: '2024-06-20'
description: 'Totali Commerce: A partir da versão 6.7 Visa permitir que o usuário,
  ao fazer um DAV com plano de pagamento parcelado, possa definir um meio de pagamento
  para cada parcela.'
categories:
- Documentação
- Totali
- Totali Order
tags: []
slug: totali-order-desktop-utiliza-meio-de-pagamento-no-parcelamento
featured_image: ''
---

**Totali Commerce: A partir da versão 6.7**

Visa permitir que o usuário, ao fazer um DAV com plano de pagamento parcelado, possa definir um meio de pagamento para cada parcela.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[MEIOPGT_ORC_DESK’, ‘Utiliza Meio de Pagamento no Parcelamento do Order Desktop**], para que a coluna [Meio de Pagamento] esteja visível na aba [4 – Parcelamentos] do Order Desktop.

Parâmetro pode ser definido apenas como Geral, ou seja, uma vez ativo, passa a ter ação em todas as filiais.

![](/images/2024/06/Parametro-MeioPagamentoParcelamento.png)

# **Utilização**

## Totali Order Desktop

Principal > DAV/Pré-Venda

Registre um novo DAV  e na aba [4 – Parcelamento] defina um plano de pagamento parcelado. Na Coluna [Meio de Pagamento] defina como cada parcela será liquidada e grave o DAV.

Os valores de cada parcela também podem ser alterados livremente mas sempre na ordem crescente das parcelas para que, ao alterar o valor da parcela 1, o valor restante seja recalculado e dividido entre as parcelas restantes. Se alterar também a parcela 2, do mesmo modo, o valor restante será novamente recalculado e dividido nas parcelas seguintes.

![](/images/2024/06/Meio-de-Pagamento-no-Order-01.png)

Também é possível utilizar dois meios de pagamento para o valor da entrada, quando houver essa condição. Ex.: Entrada de R$ 600,00, sendo R$ 150,00 espécie e R$ 150,00 em Cartão de Débito. Para isso, selecione um plano de pagamento configurado para ter um valor de entrada e utilize o campo [Qtd entrada] e insira uma quantidade. Em seguida defina os meios de pagamento na aba [Parcelamentos].

![](/images/2024/06/Order_Meio_de_Pagamento-1.png)

**ATENÇÃO:** DAV com Meios de Pagamento que exigem um cliente válido, como Carnê, Boleto, Faturamento, etc. não poderão ser gravados caso o usuário faça o DAV “Ao Consumidor”. Quando isso ocorrer, uma mensagem será exibida informando o usuário a inserir um cliente válido na aba [3- Geral].

![](/images/2024/06/Meio-de-Pagamento-exige-cliente-informado.png)

---

**IMPORTANTE**: Quando são definidos meios de pagamento com cartão de crédito ou débito via TEF, a(s) parcela(s) também pode(m) ser paga(s) com cartão manual, ficando a critério do operador no momento da finalização da venda.

---

Caso não sejam definidos meios de pagamento, ao resgatar no DAV, o Totali PoS Pro permitirá que a operação seja finalizada na forma padrão, ou seja, o operador define valores e meios de pagamento.

![](/images/2024/06/Meio-de-Pagamento-no-Order-03.png)

No Totali PoS Pro, faça o resgate do DAV e finalize a operação de venda, que deverá disponibilizar os meios de pagamento conforme definidos no DAV. Importante destacar que [Dinheiro] e [Carteira Digital Pix] sempre estarão disponíveis por serem vantajosos para o lojista e consumidor.

![](/images/2024/06/Meio-de-Pagamento-Pos-Pro-00.png)

![](/images/2024/06/Meio-de-Pagamento-Pos-Pro-01-1.png)

![](/images/2024/06/Meio-de-Pagamento-Pos-Pro-02-1.png)

Após realizar o pagamento da parcela 1 com o meio [Débito], o mesmo não aparecerá mais disponível. Restarão os meios [Cartão de Crédito] para o segundo pagamento definido no DAV e os demais meios à vista que estão sempre disponíveis.

![](/images/2024/06/Meio-de-Pagamento-Pos-Pro-04-1.png)

![](/images/2024/06/Meio-de-Pagamento-Pos-Pro-05-1.png)

![](/images/2024/06/Cupom-Eletronico.png)

![](/images/2021/09/LogoGesti.png) [2024034126](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2024034126)
