---
title: Totali PoS – Cupom Impresso sem Destacar Desconto ou Acréscimo
date: '2023-07-27'
description: 'Totali Commerce: A partir da versão 6.3 – Totali PoS – A
  partir da versão 15.3 r2 Ao efetuar vendas informando o valor do(s) item(s) manualmente,
  o cupom é impresso trará o valor informado, sem destacar eventuais descontos ou
  acréscimos. Totali Order Desktop não exibirá desconto ou acréscimo ao alterar o
  valor de tabela nas … Ler mais'
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Cupom impresso sem desconto/acréscimo
- Nâo destacar acréscimo no PoS
- Nâo destacar desconto no PoS
- Preço Informado
- Preco informado no Order
slug: totali-pos-cupom-impresso-sem-destacar-desconto-ou-acrescimo
featured_image: ''
---

**Totali Commerce: A partir da versão 6.3 – Totali PoS – A partir da versão 15.3 r2**

Ao efetuar vendas informando o valor do(s) item(s) manualmente, o cupom é impresso trará o valor informado, sem destacar eventuais descontos ou acréscimos.

Totali Order Desktop não exibirá desconto ou acréscimo ao alterar o valor de tabela nas colunas próprias e o valor impresso não conterá descontos ou acréscimos destacados no cupom.

No Totali Order Web, ao editar o item e informar manualmente o valor ou já inserir o item com valor informado, o valor impresso não conterá descontos ou acréscimos destacados no cupom.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[‘PRECO_INFORMADO‘, ‘Preço Informado substitui o preço de tabela no PoS/Order?**], para que, ao realizar uma operação de venda com preço informado manualmente, ou resgatando um DAV onde também os valores dos itens foram informados alterados,  a impressão do cupom não destaque o desconto ou acréscimo, imprimindo somente o valor líquido.

Parâmetro pode ser definido como Geral (Para todas as filiais) ou aplicada em uma filial específica.

![](/images/2023/07/Parametros-Preco-Informado-no-DAV.png)

# **Utilização**

## Totali Order Desktop

Ao fazer um DAV com valores informados manualmente, alterando os valores de tabela, note que não há inserção de percentuais ou valores de descontos ou acréscimos. São esses valores que devem ser resgatados e impressos sem que sejam mostrados descontos ou acréscimos.

Veja a tela com valores de tabelas e depois com valores alterados:

![](/images/2023/07/Valores-de-tabela-DAV.png)

![](/images/2023/07/Valores-Informados-DAV.png)

## Totali PoS

Resgate o DAV ou inicie uma operação de venda em NF-e ou NFC-e informando o valor antes da referência do produto, seguido do símbolo de cifrão e o valor pelo qual deseja que seja o valor final do produto.

Exemplo: Valor de tabela = R$ 39,90 – Valor informado na venda = 35$7891114119664.

![](/images/2023/07/Preco-Informado-01.png)

![](/images/2023/07/Preco-Informado-02.png)

Observe que no cupom impresso não há o valor do desconto aplicado na operação, ou seja, será sempre impresso o valor informado, desconsiderando eventuais descontos ou acréscimos adicionados ao valor de tabela.

![](/images/2023/07/Cupom-Sem-desconto-destacado.png)

![](/images/2021/09/LogoGesti.png) [20230613984](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=20230613984)

![](/images/2021/09/LogoGesti.png) [2023093600](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023093600)
