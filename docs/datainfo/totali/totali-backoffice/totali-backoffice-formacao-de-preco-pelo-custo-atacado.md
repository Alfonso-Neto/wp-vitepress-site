---
title: 'Totali Backoffice – Formação de Preço pelo Custo: Atacado – Decreto
  20747 – Alagoas'
date: '2022-05-09'
description: Totali Backoffice |  Formação de preço pelo custo. Necessário que a base
  esteja na versão 6.1D do Totali Commerce.
categories:
- Totali
- Totali Backoffice
tags:
- Formação de Preço pelo Custo
slug: totali-backoffice-formacao-de-preco-pelo-custo-atacado
featured_image: ''
---

**Totali Backoffice** |  Formação de preço pelo custo. Necessário que a base esteja na versão 6.1D do Totali Commerce.

Refere-se ao Decreto 20747 de 26 de junho de 2012 do Governo do Estado do Alagoas. Baixe o arquivo do decreto [aqui](https://docs.datainfo.inf.br/wp-content/uploads/2020/10/DECRETO-20747-26-06-2012.pdf). O decreto estabelece que o benefício se aplica para compras fora do Estado, para filial cadastrada como Substituta e produtos Tributados.

#

# **Configuração**

## **Totali Config – Impostos**

Produto > Impostos > ICMS > Normal

Cadastre os percentuais de ICMS específico de acordo com o decreto para todos os percentuais envolvidos na operação.

![](/images/2022/05/icms-especifico-ttconfig.png)

Filial que recebe a compra precisa estar configurada como Substituta.

![](/images/2022/05/Filial-Substituta.png)

## **Totali Backoffice – Impostos**

No cadastro de produtos, guia Impostos > Estaduais, o produto deve estar configurado como Tributado e na guia Complemento, a opção “Forçar substituído (60) mesmo para empresa substituta” deve estar DESMARCADA.

![](/images/2022/05/Produto-Tributado.png)

![](/images/2022/05/Forca-cst60.png)

## **Totali Web – Parâmetros Gerais**

Configurações> Parâmetros > Parâmetros por Filial

Um parâmetro deve ser informado para que possibilitar o benefício fiscal.

Adicione o parâmetro [ ***Utiliza ICMS Específico? Regras específicas que não geram crédito de ICMS na formação de preço***s***– USA_ICMS_ESPECIFICO*** ].

![](/images/2022/05/Add-Parametro-icms-especifico-CW.png)

![](/images/2022/05/Parametro-icms-especifico-CW.png)

# **Utilização**

## **Calcula custo de venda**

Principal > Produtos > Preços > Formação pelo custo

Definir as condições de busca e pesquisar para trazer os resultados. Serão apresentados os valores de Custo de Aquisição, Custo de Venda e Valores Finais baseados nos critérios estabelecidos.

![](/images/2022/05/icms-especifico-custo-aquisicao.png)

Observe se o Estado possui percentual de Fundo de Combate à Pobreza. Caso possua, informar o percentual no item para que seja incluído no Custo de Venda. Baixe o arquivo de configuração do FCP [aqui](https://docs.datainfo.inf.br/wp-content/uploads/2020/10/Fundo-de-Combate-a-Pobreza.pdf).

![](/images/2022/05/icms-especifico-custo-Venda.png)

No valores finais, pode-se alterar os valores de [% Lucro] e [Preço] para obter o [Preço de Venda Calculado] desejado.

![](/images/2022/05/icms-especifico-valores-finais.png)

## Transferência entre filiais

Para obtenção do benefício fiscal, a transferência deve ocorrer da filial Substituta para uma filial Substituída.

![](/images/2021/09/LogoGesti.png) [2022046852](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022046852)
