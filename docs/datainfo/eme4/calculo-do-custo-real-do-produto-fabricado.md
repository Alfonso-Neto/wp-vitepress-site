---
title: EME4 – Custos – Cálculo do Custo Real do Produto Fabricado
date: '2019-07-10'
description: EME4 – Versão 04.04.00 | Cálculo do custo real do produto fabricado
  considerando Manutenção Industrial, Serviços de Industrialização, Depreciação de
  Máquinas e Equipamentos, Matérias-Primas, Gastos Gerais de Fabricação, Energia Elétrica,
  Salários, entre outros. Este cálculo destina-se às empresas que possuem integração
  do Sistema de Manufatura SEED com o EME4.
categories:
- Custos
- EME4
tags:
- Produtos
- Seed
slug: calculo-do-custo-real-do-produto-fabricado
featured_image: ''
---

**EME4 – Versão 04.04.00**| ** Cálculo do custo real do produto fabricado** considerando Manutenção Industrial, Serviços de Industrialização, Depreciação de Máquinas e Equipamentos, Matérias-Primas, Gastos Gerais de Fabricação, Energia Elétrica, Salários, entre outros.

Este cálculo destina-se às empresas que possuem **integração do Sistema de Manufatura SEED com o EME4**.

# **Custos**

## **Contas Custeio**

Custos > Contas Custeio

Através da conta de custeio é possível chegar no valor contábil de uma conta contábil e filtrar por centro de custo.

Exemplo: se a empresa possui uma conta contábil [ ***Manutenção de Máquinas Injetoras***], sendo necessário apurar os custos por máquina, onde cada máquina é um centro de custo, pode-se criar uma conta de custeio para cada centro de custo, apontando para a conta contábil [***Manutenção de Máquinas Injetoras*** ].

Será apresentada a tela de cadastro contendo os campos abaixo:

***Código:*** informar o código da conta de custeio;

***Nome:** i*nformar o nome da conta de custeio;

***Situação:***por padrão será ativo, podendo a qualquer momento ser desativada;

***Validade:***data de validade da conta de custeio;

***Tipo de Classe:***caso deseje utilizar um tipo de classe para esta conta de custeio;

***Conta Contábil:** s*erá aberto um lookup para busca da conta contábil;

***Centro de Custo:** s*erá aberto um lookup para busca do centro de custo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/ContasCusteio1.png)

A fim de agilizar o cadastro tem-se a opção [ ***Inclusão Rápida***] que pode ser acessada ao clicar no botão [***Mostrar Navegador*** ![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/MostrarNavegador.png) ].

![](/images/2019/07/GridContasCusteio.png)

Ao clicar em  [ ***Inclusão Rápida*** ] será apresentado um grid para seleção de uma ou mais contas contábeis.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/ContaCusteio_ConContabil.png)

Basta marcar o registro, pressionar [ ***Enter*** ] e selecionar os centros de custo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/ContaCusteio_CentroCusto.png)

Após selecionar todas as contas desejadas, pressionar [ ***Enter*** ]. Os registros serão incluídos, devendo-se informar:

***Código***: será a junção do código da conta contábil + código do centro de custo;

***Nome***: será a junção do nome da conta Contábil + nome do centro de custo.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/ContCusteio_incluidas.png)

## **Períodos dos Lançamentos Custeio**

Custos > Períodos dos Lançamentos Custeio

O cadastro de períodos de apuração de custo permite realizar o controle de lançamentos no período.

Ao incluir um período serão mostrados os campos:

***Filial:** i*nformar a filial dos lançamentos;

***Período Inicial:** i*nformar o mês/ano dos lançamentos;

***Situação:*** por *default* será [ ***Aberto*** ];

***Motivo:***será obrigatório quando existir mudança de situação de *Fechado* para *Aberto.*

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/Periodo.png)

A tela manterá histórico de ocorrência:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/Periodo2.png)

Após gravação de reabertura:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/Periodo3.png)

## **Grupos de Custeio**

Custos > Grupos de Custeio

Permite criar os agrupamentos de custos para que seja possível ter uma visão mais sintética dos custos.

Incluir um grupo de custeio:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/GrupoCusteio.png)

A tela é composta por dois *details* [ ***Contas Custeio***] e [***Critérios Rateio CC***].

No *detail* [ ***Contas Custeio*** ], onde foram incluídas as contas de custeio (passo anterior), são apresentadas somente as contas que não estão vinculadas a algum agrupamento.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/GrupoCusteio_Contas.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/GrupoCusteio_Contas_Incluidas.png)

No *detail* [ ***Critérios Rateios CC***] deve ser definido o rateio dos valores lançados dos centros de custos do tipo indiretos como, por exemplo, Qualidade.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/GrupoCusteio_Contas_Inclur-1.png)

Informar [ ***Centro Custo destino***] e [***% Rateio*** ] no *detail* [ ***CC Destino*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/GrupoCusteio_Contas_Inclur.png)

No exemplo abaixo foi definido que, dentre os valores lançados no centro de custo **Qualidade,** serão repassados 50% do valor para o centro de custo Injeção, 25% para Montagem – Krone e os outros 25% para Ferramentaria

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/GrupoCusteio_CentroCustorateio.png)

## **Tipo Documento Contabilização Custos**

Custos > Tipo Documento Contabilização Custos

Após apuração de custos deve-se definir quais os tipos de documentos que deverão ser recontabilizados.

Ao pressionar [ ***+*** ] serão mostrados os documentos que possuem a integração com contabilidade ativa, sendo possível incluir um ou mais registros.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/06/tipo_documento.png)
