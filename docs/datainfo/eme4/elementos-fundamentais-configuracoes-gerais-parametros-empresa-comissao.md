---
title: EME4 – Elementos Fundamentais – Configurações Gerais – Parâmetros
  Empresa – Comissão
date: '2019-08-09'
description: Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa
    Clicar em [ Vendas ], [ Vendas ]. Na tela [ Parâmetro Empresa Vendas ], clicar
  na aba [ Comissão ]. | As configurações dos parâmetros da empresa, incluindo as
  informações referente comissões, possuem prazo de validade conforme os campos [
  Data Inicial ] e [ … Ler mais
categories:
- EME4
- EME4 Elementos Fundamentais
- EME4 Vendas
tags:
- Comissões
slug: elementos-fundamentais-configuracoes-gerais-parametros-empresa-comissao
featured_image: ''
---

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

Clicar em [ ***Vendas***], [***Vendas*** ].

Na tela [ ***Parâmetro Empresa Vendas***], clicar na aba [***Comissão*** ].

![](/images/2019/08/Comissoes_Parametros_Empresa.png)

| As configurações dos parâmetros da empresa, incluindo as informações referente comissões, possuem prazo de validade conforme os campos [ ***Data Inicial***] e [***Data Final*** ].

![](/images/2019/08/Comissoes_Parametros_Empresa.png)

**Calcula Comissão Vendedor**: o padrão do sistema é calcular comissão para representante. Sendo assim, para calcular comissão para vendedor é necessário marcar este parâmetro;

**Calcula Comissão Supervisor**: calcula comissão para supervisor;

**Calcula Comissão Segundo Representante**: calcula comissão para segundo representante;

**Considerar Frete CIF Cálculo do Desconto Comissão**: considera frete CIF no cálculo do desconto da comissão;

**| CIF (Cost, Insurance and Freight/Custo, Seguro e Frete)**: termo comercial que significa que o vendedor deve pagar os custos necessários para transportar mercadorias para um destino final.

**Considerar Prazo Médio Cálculo Desconto Comissão**: considera o prazo médio no cálculo do desconto da comissão;

**Dias para Prazo Médio Comissão/Margem Lucro**: número de dias a ser considerado no cálculo da comissão/margem de lucro;

| O número de **Dias Para Prazo Médio Comissão/Margem Lucro** é considerado somente se as opções Considerar Frete CIF Cálculo do Desconto Comissão e Considerar Prazo Médio Cálculo Desconto Comissão estiverem marcados.

**Taxa Diária Comissão/Margem Lucro**: taxa diária (valor monetário) para cálculos de margem de lucro e de comissão por faixa de desconto;

**Habilitar Múltiplos Representantes por Cliente**: permitir múltiplos representantes por cliente. Para mais informações, clique [aqui](http://docs.eme4.inf.br/multiplos-vendedores-no-item-do-documento/).

---

![](/images/2019/08/Comissoes_Formulas.png)
**% Frete** = Valor Frete / Valor Líquido – Frete Dados Entrega Documento (CIF)

**% Prazo Médio** = ((Soma dos Dias das Parcelas / Quantidade de Parcelas) – Dias para Prazo Médio Comissão/Margem de Lucro) * Taxa Diária Comissão/Margem Lucro

**% Desconto** = ((Valor Bruto – (Valor Líquido – % Frete – % Prazo Médio)) / Valor Bruto) * 100

---
