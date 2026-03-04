---
title: Totali PoS – Utilizar edição de Parcelas
date: '2023-06-26'
description: 'Totali Commerce: A partir da versão 6.2 – Totali PoS – A
  partir da versão 15.2 r5  Possibilita ajustar datas de vencimento e valor das parcelas
  nas operações de venda.'
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Ajustar Parcelas
- Editar Parcelas
- Editar Valor Parcela
- Editar Vencimento
slug: totali-pos-utilizar-edicao-de-parcelas
featured_image: ''
---

**Totali Commerce: A partir da versão 6.2 – Totali PoS – A partir da versão 15.2 r5**

Possibilita ajustar datas de vencimento e valor das parcelas nas operações de venda.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[‘USA_EDT_PAR_POS’, ‘Utiliza edição de Parcelas no PoS?**], para que, ao utilizar os Meios de Pagamento [Carnê] ou [Boleto], seja possível editar as datas e valores das parcelas nas operações de venda. Pode ser Geral ou por Filial.

![](/images/2023/06/Parametro-Edita-Parcelas.png)

# **Utilização**

## Totali PoS

Inicie uma operação de venda em NF-e ou NFC-e informando um documento válido, CPF ou CNPJ e insira os itens da venda. Após confirmar utilizando a tecla [F12], escolha [Carnê] ou [Boleto] na tela de [Meios de Pagamento].

![](/images/2023/06/Tela-Meios-de-Pagamento.png)

Selecione o plano de pagamento utilizando as setas do teclado ou informe o número de parcelas, o número do plano e clique em [F10 Detalhes].

![](/images/2023/06/Tela-Detalhes-Carne-01.png)

Na tela de Detalhes, informe eventual desconto/acréscimo, faça ajustes nos [Totais] ou nas [Condições] e clique em [F12 Confirma].

![](/images/2023/06/Tela-Detalhes-Carne-02-1.png)

Na tela que segue, faça os ajustes nas datas e nos valores como desejar e clique em [F12 Confirma].

![](/images/2023/06/Tela-Ajuste-de-Parcela-01.png)

Ao ajustar os valores das parcelas, será exibido o [Valor da Diferença] para orientar o usuário para a correta divisão dos valores. Quando a soma das parcelas for inferior ao [Valor Total a Pagar], o valor da diferença será negativo e positivo caso a soma das parcelas seja superior. Ajuste os valores até a diferença ficar zerada e clique em [F12 Confirma].

![](/images/2023/06/Tela-Detalhes-Carne-03.png)

![](/images/2023/06/Tela-Ajuste-de-Parcela-03.png)

Caso o usuário tente gravar a venda com diferença nos valores, será exibido um aviso. Ao retornar, a tela assumirá os valores originais, devendo o operador, recomeçar os ajustes.

![](/images/2023/06/Tela-Ajuste-de-Parcela-Retorna.png)

![](/images/2021/09/LogoGesti.png) [2023023021](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023023021)
