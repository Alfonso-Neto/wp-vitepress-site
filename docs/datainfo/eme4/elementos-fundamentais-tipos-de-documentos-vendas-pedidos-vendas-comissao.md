---
title: EME4 – Elementos Fundamentais – Tipos de Documentos – Vendas
  – Pedidos Vendas – Comissão
date: '2019-08-09'
description: EME4 – Versão 05.01.00 | Configuração e utilização de tipos de
  documentos para pedidos de vendas com comissões.
categories:
- EME4
- EME4 Elementos Fundamentais
- EME4 Vendas
tags:
- Comissões
- TiposDocumento
slug: elementos-fundamentais-tipos-de-documentos-vendas-pedidos-vendas-comissao
featured_image: ''
---

**EME4 – Versão 05.01.00 |**Configuração e utilização de tipos de documentos para** pedidos de vendas com comissões.**

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas

Na tela [ ***Tipo de Documento*** ], clicar na aba [ ***Comissão*** ].

**Base Comissão**: base da comissão (ex.: Valor Líquido Documento, Valor Líquido sem IPI e sem ICMS Retido, Valor Mercadorias) que será considerada para o cálculo da comissão no documento e sobre o qual será aplicado o percentual da comissão;

Ao registrar uma cotação, pedido ou NF de venda e utilizar um tipo de documento cuja [ ***Base Comissão***] = [***Valor Líquido Sem IPI, Sem ICMS Retido e Sem ICMS Normal***] , o valor da comissão do representante será calculado sobre o** Valor Total – Valor Imposto**.

Ex.: pedido de venda com 50 itens do produto “A”, com valor unitário de 40,00 e alíquota ICMS = 18% (360,00):
– se [ **Base Comissão**] = [**Valor Mercadorias** ], a comissão do representante será sobre o Valor Total de 2.000,00;
– se [ **Base Comissão**] = [**Valor Líquido SEM IPI, Sem ICMS Retido e Sem ICMS Normal** ], a comissão do representante será sobre o Valor Base de 1.640,00 (2.000,00 – 360,00).

**Descrição Parte Documento**: descrição da aba (ex.: Extra, Prêmio, Bônus, Adicional) ref. comissão ao carregar o tipo de documento. Recomenda-se manter o valor padrão: “Comissão”;

![](/images/2019/08/Comissoes_Pedido01-1.png)

**Atribuir % Lib. Faturamento do Representante**: atribuir percentual de comissão do representante a ser liberado no faturamento da venda;

| Ao marcar o campo **Atribuir % Lib. Faturamento do Representante **, o campo % Comissão Liberado no Faturamento será automaticamente desabilitado. Será considerado o % Comissão Liberado no Faturamento do** Cadastro do Representante** (e não do Tipo de Documento). No exemplo, abaixo, o percentual de comissão considerado será 75% (e não 70%).

![](/images/2019/08/Comissoes_Representantes-1-1.png)

**% Comissão Liberado no Faturamento**: percentual de comissão liberado ao representante no faturamento do documento;

**% Comissão Liberado no Faturamento Vend. Interno**: percentual de comissão liberado ao vendedor interno no faturamento do documento;

**% Comissão Liberado no Faturamento Supervisor**: percentual de comissão liberado ao supervisor no faturamento do documento;

Após a liberação do percentual de comissão no faturamento, tem-se a liberação do restante do valor sendo realizada proporcionalmente ao recebimento dos títulos gerados pelo faturamento.

Exemplo:

**Valor Pedido**: 1.000,00
**% Comissão**: 10% (100,00)
**% Comissão Liberado no Faturamento**: 70%
**Número de Parcelas**: 2

Valor da comissão liberada no faturamento: (100,00 * 70%) = 70,00
Valor da comissão liberada na parcela 1/2: (100,00 * 30%)/2 = 15,00
Valor da comissão liberada na parcela 2/2:  (100,00 * 30%)/2 = 15,00

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TipoDocumento.png)

![](/images/2019/08/Comissoes_Pedido02-1.png)

**Origem % Comissão**: origem do percentual da comissão (Representante, Parcelamento ou Tabela Comissão);

**Representante**

![](/images/2019/08/Comissoes_Origem_Representante-1.png)

**Parcelamento**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_Origem_Parcelamento.png)

**Tabela Comissão**

![](/images/2019/08/Comissoes_Origem_TabelaComissoes-1.png)

**Tipo Percentual Comissão**: tipo de percentual da comissão (À Vista, A Prazo);
**Atribuir Representante do Cliente**: atribuir representante ao cliente;
**Habilita Parte Comissão Documento Simplificado**: habilitar parte da comissão no documento simplificado;

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_PedidoSimplificado2-1024x219.png)

| Lembre-se que, para que a **aba Comissão** seja mostrada no Pedido de Venda Simplificado é necessário que haja um **Tipo de Documento associado em Parâmetros Filiais > Vendas > Documento Vendas**.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_PedidoSimplificado1.png)

**Utiliza % Desconto Médio**: utilizar percentual de desconto médio. Clique [aqui](http://docs.eme4.inf.br/calculo-do-desconto-medio-na-venda/) para mais informações.
