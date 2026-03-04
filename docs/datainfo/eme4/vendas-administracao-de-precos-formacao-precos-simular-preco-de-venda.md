---
title: EME4 – Vendas – Administração de Preços – Formação Preços
  – Simular Preço de Venda
date: '2021-04-19'
description: O Simulador de Preço de Venda permite que sejam feitas alterações de
  alguns índices de preços de venda, no momento de sua formação, para assim chegar
  ao preço ideal de venda.
categories:
- EME4
- EME4 Vendas
tags:
- FormaçãoPreçosVenda
- Preços
- Simulador
slug: vendas-administracao-de-precos-formacao-precos-simular-preco-de-venda
featured_image: ''
---

O **Simulador de Preço de Venda** permite que sejam feitas alterações de alguns índices de preços de venda, no momento de sua formação, para assim chegar ao preço ideal de venda.

# **Configuração**

## **Criar Tabelas de Preços**

Vendas > Administração de Preços > Criar Tabelas de Preços

A simulação de preços de venda pode ser realizada conforme o enquadramento do cliente (por exemplo, varejista, atacadista e consumidor final) e suas diferentes particularidades de impostos para cada venda.

Criar/editar tabela de preços.

Em [ ***Item Tabela***], clicar em [ + ], informar os campos necessários e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecoVenda_PISCOFINS_5.png)

## **Configurar Parâmetros Formação Preços**

Vendas > Administração de Preços > Formação Preços > Configurar Parâmetros Formação Preços

| Também é possível configurar os índices em: [Vendas > Administração de Preços > Formação Preços > Configurar Índices Formação Preço por Lista.](http://www.eme4.inf.br/subsites/eme4_boletec/ConfigurarIndicesFormacaoPreco.html)

Selecionar [ ***Tipo Fórmula ]***, [***Lista de Preço***], [***Item Tabela***] e [***Tabela Preço Fornecedor*** ].

Selecionar [ ***Tipo Preço Formação*** ]:

Preço Última Compra
Preço Fornecedor Lista
Preço Custo Produto
Preço Liq. Fornec. Produto
Preço Ult. Compra + IPI + Frete + ICMS ST
Preço Ult. Compra + IPI + Frete + ICMS + ICMS ST
Custo Médio Produto
Preço Última Compra em Moeda de Compra
Preços Custo por M2
Custo Informado Produto
Custo Reposição
Custo de Produção*
Custo Composição Item Docto

***Custo de Produção**= soma dos custos da [***Composição***] + soma dos custos de [***Serviços Composição*** ] disponível em Produção > Manutenção Produtos/Serviços/Composição > Manter Produtos Produzidos.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda9.png)

### **Aba Indexador**

| Os percentuais informados serão considerados como **default** e incidirão sobre o preço de vendas calculado na simulação. Além disso, somente ficarão visíveis/disponíveis na simulação caso estejam habilitados nos parâmetros do usuário.

Valores disponíveis em [ ***Não Calcular PIS IPI e COFINS*** ]:

IPI/PIS/COFINS – Ambos
IPI/PIS/COFINS – Sobre Custo
IPI/PIS/COFINS – Sobre Venda
IPI – Sobre Custo
IPI – Sobre Venda
IPI – Ambos
PIS/COFINS – Sobre Custo/IPI – Sobre Venda

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecoVenda_PISCOFINS_1.png)

Exemplos:

**Não Calcular PIS/COFINS – Sobre Custo/IPI Sobre Venda**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecoVenda_PISCOFINS_2.png)

**Calcular PIS/COFINS – Sobre Custo/IPI Sobre Venda**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecoVenda_PISCOFINS_3.png)

### **Aba Indexador**

Se [ ***Tipo Fórmula***] =**Indexador**(em [***Configurar Parâmetros Formação Preços***], aba [***Índices Grupos Produtos***])**,**o sistema considerará [***% Margem Lucro*** ] no cálculo do indexador.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda16.png)

### **Aba Fórmula**

Se [ ***Tipo Fórmula***] =**Fórmula**(em [***Configurar Parâmetros Formação Preços***], aba [***Índices Grupos Produtos***])**,**o sistema considerará [***% Fixo Adicional Venda***],  [***Alíquota Simples***] e [***Fórmula*** ] no cálculo do preço de venda.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda17.png)

### **Aba Markups Simulação Preço de Venda**

Na aba [ ***Produtos***] selecionar a família de produtos e na aba [***Índices Grupos Produtos***], clicar em [**+** ].

Selecionar [ ***Item Tabela***], clicar na aba [***Markups Simulação Preço de Venda***], informar  [***% Markup 1***], [***% Markup 2***] e/ou [***% Markup 3***] (valores percentuais) e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda10.png)

## **Parâmetros do Usuário**

Elementos Fundamentais > Configurações Gerais > Parâmetros do Usuário

Criar/editar o usuário.

Nas abas [ ***Vendas***], [***Simulação de Venda*** ]

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda15.png)

**Permite Simular Preço Cotação Venda/Pedido Venda/Nota Venda **: habilita o botão [***Simular Preço de Venda [Ctrl + S]*** ] em:

Vendas > Cotações Vendas > Registrar Cotação, aba [ ***Item Produto*** ]

![](/images/2021/04/SimularPrecovenda1-1.png)

Vendas > Pedido de Venda > Pedidos Venda, aba [ ***Item Produto*** ]

![](/images/2021/04/SimularPrecovenda2-1.png)

Vendas > Notas Fiscais de Venda > Registrar Nota Fiscal de Venda, aba [ ***Item Produto*** ]

![](/images/2021/04/SimularPrecovenda3-1.png)

**Mostrar Últimas Compras na Simulação Venda**: mostra informações das últimas compras, isto é, dos produtos comprados pela empresa dos seus fornecedores. Refere-se às compras de produtos para revenda (não se aplica, portanto, aos produtos produzidos pela própria empresa).

Ao [ ***Atualizar Custo Reposição***] atualiza a família de produtos, aba [***Índices Grupos Produtos***], campos [***Custo Reposição***], [***% IPI***], [***% Créd. ICMS***], [***% PIS/COFINS***], [***% MVA ICMS-ST***] e [***% Frete Compra*** ]*.

* [ ***% Frete Compra***] = [***Frete***] + [***Frete Terc.*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda4.png)

| Para utilizar uma lista de preço padrão (grupo [ ***Preço Atual*** ]) deve-se:

Acessar [ ***Elementos Fundamentais***], [***Configurações Gerais***], [***Parâmetros Filiais*** ];
Clicar em [ ***Vendas***  ], [***Documento Vendas***] e editar [***Filial*** ];
Na aba [ ***Simulação Vendas***] selecionar [***Lista Preços Padrão Formação Vendas***] e [***Confirmar*** ].

**Permite Alterar Lista Preço na Simulação Venda **: habilita o botão [***Atualizar Preço Lista/Ind. Grp. Prod (F5)*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda6.png)

Ao [ ***Atualizar Preço Lista/Ind. Grp. Prod (F5)*** ] deve-se selecionar a lista de preços:

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda7.png)

**Permite Alterar Custo/Imp. Entr. Simulação Venda:**habilita os campos do grupo [***Informações Custos/Compras*** ] permitindo editá-los na simulação de preço de venda;

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda5.png)

**Efetua Simulação de Preços para Valor Unitário**: se este parâmetro estiver marcado o preço de simulação (acessado ao Registrar Pedido de Venda,  será atribuído ao valor unitário, caso contrário, será atribuído ao valor unitário com desconto. Isso em cotação de venda, pedido de venda e nota de venda – através da simulação de preço. Foi implementado no chamado 201810/1202 – Neste chamado tem a funcionalidade da Taxa Simples nacional

**Habilitar Markups na Simulação de Venda **: permite que [***Nome Markup 1***], [***Nome Markup 2***] e/ou [***Nome Markup 3*** ] informados sejam mostrados na simulação de venda;

**Nome Markup 1/2/3**: informar o nome do markup 1, 2 e/ou 3.

| Não basta informar os nomes dos markups, sendo necessário marcar [ ***Habilitar Markups na Simulação de Venda*** ] para mostrá-los na simulação de venda.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda14_.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda11.png)

O [ ***Preço Calc.***] é atualizado conforme os valores percentuais (ou monetários ) dos markups.

Por exemplo, ao alterar [ ***Preço Calc.***] de 100,00 para** 200,00 **, os markups de venda [***Adicional 1***] e [***Adicional 2***] (respectivamente, 5 e 10%) incidirão sobre este novo valor resultando, então, em um [***Preço de Venda*** ].

# **Utilização**

## **Simular Preço de Venda**

Vendas > Administração de Preços > Formação Preços > Simular Preço de Venda

| A simulação de preço de venda está relacionada diretamente com as configurações constantes nos **parâmetros do usuário** e, portanto, com o **usuário logado**.

Informar [ ***Filial***], selecionar [***Produto***] e clicar em [***Simular Preço Produto*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda12.png)

| Os percentuais informados serão considerados como **default** e incidirão sobre o preço de vendas calculado na simulação. Além disso, somente ficarão visíveis/disponíveis na simulação caso estejam habilitados nos parâmetros do usuário.

| O **preço de venda será visualizado com 2 casas decimai**s, porém no momento de atualizar o preço será gravada a quantidade de casas decimais da lista de preços que está sendo atualizada. Caso a lista de preços não possua configurações de casas decimais, será gravado o padrão, isto é, 2 casas decimais.

|  |  |
| --- | --- |
| **Informações Custos** | |
| **Compras**|**Origem do Valor** |
| Custo Bruto | Tipo Preço Formação5A |
| IPI¹ | 6 |
| ICMS | % Crédito ICMS5B |
| PIS/COFINS¹ | 6 |
| ST² | % MVA ICMS-ST5B |
| Despesas | Valor informado |
| Frete | % Frete Compra55B |
| Custo Total | Valor calculado |
| **Markups Venda** |  |
| Markup 1 | % Markup 15D |
| Markup 2 | % Markup 25D |
| Markup 3 | % Markup 35D |
| **Informações Venda** | |
| **Vendas** |  |
| Financeiro | % Financeiro Venda5B |
| Frete | % Frete Venda5B |
| Comissão | % Comissão5B |
| Lucro | % Margem Lucro5C |
| IPI¹ | 6 |
| ICMS3 | Trib. UF ICMS com redução |
| PIS/COFINS¹ | 6 |
| IR | % Imposto Renda5B |
| CSSL | % CSSL5B |
| INSS | % INSS5B |
| Taxa SN | 4 |

1. Conforme opção selecionada em [ ***Não Calcular PIS IPI e COFINS*** ] em 5.

2. Caso preenchido zera % ICMS (Vendas).

3. Conforme UF (do Cliente no documento e, caso contrário, da Empresa). Caso esteja zerado utiliza [ ***% ICMS Interno*** ] em B.

4. A simulação de preço de venda a partir da [ ***Taxa SN*** ] desconsidera todos os demais impostos fixados nos parâmetros de formação de preços de vendas. Para tanto, é necessário configurar Parâmetros Filiais e Parâmetros Formação Preços:

1o. Acessar [ ***Elementos Fundamentais***], [***Configurações Gerais***], [***Parâmetros Filiais***], clicar em [***Geral***], [***Geral***] e editar [***Filial*** ].

Na aba [ ***Geral***], selecionar [***Código Regime Tributário***] =**Simples Nacional** e [**Confirmar** ].

É possível, também, informar [ ***Taxa Recolhimento Simples Nacional*** ]. Desta forma, na simulação será considerada a taxa por filial.

2o. Acessar [ ***Vendas***], [***Administração de Preços***], [***Formação Preços***], [***Configurar Parâmetros Formação Preços***] e editar [***Família*** ].

Na aba [ ***Índices Grupos Produtos***] informar [***Taxa Simples Nacional***] e [***Confirmar*** ].

| Ao informar o valor da taxa do Simples Nacional em Parâmetros Filiais (taxa por filial) e Parâmetros Formação Preços (taxa por família de produtos), o valor considerado será o da **família de produtos**.

5. Administração de Preços > Formação Preços > Configurar Parâmetros Formação Preço:

Aaba [ ***Índices Grupos Produtos*** ]. 

Babas [ ***Índices Grupos Produtos***], [***Indexador*** ]. 

Cabas [ ***Índices Grupos Produtos***], [***Margem Lucro*** ]. 

Dabas [ ***Índices Grupos Produtos***], [***Markups Simulação Preço de Venda***]. 

6. Em [ ***Elementos Fundamentais***], [***Configurações Gerais***], [***Parâmetros Empresa***], [***Vendas***], [***Vendas***], aba [***Preço***] tem-se [***Utilizar PIS/COFINS/IPI Índ. Grp. na Form. Preços***]. Caso esta opção esteja marcada, os percentuais de [***IPI***] e [***PIS/COFINS*** ] (Vendas) serão do Índice do Grupo, caso contrário, o sistema utilizará os percentuais da tributação do produto.

Ao clicar em [ ***Salvar e Fechar***] as informações são gravadas na aba [***Ocorrências*** ] permitindo visualizar e editá-las em simulações futuras.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/04/SimularPrecovenda13.png)

![](/images/2021/03/Logo_Gest_2.png) 2021031509 e 2021023824
