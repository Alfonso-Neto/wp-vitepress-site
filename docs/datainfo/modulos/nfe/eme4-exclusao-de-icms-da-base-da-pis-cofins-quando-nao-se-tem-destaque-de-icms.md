---
title: EME4- Exclusão de ICMS da Base da PIS/COFINS quando não se tem Destaque de
  ICMS
date: '2023-12-01'
description: 'Para fins de atender clientes que não destacam ICMS no lançamento, por
  exemplo clientes que tem Credito Presumido e não lança crédito nas entradas de matérias
  primas, mas deseja atender a MP1159/2023 sobre a exclusão do ICMS da Base de Cálculo
  PIS/COFINS foi criada os seguintes parâmetros:'
categories:
- EME4
- EME4 Compras
- NFe
tags: []
slug: eme4-exclusao-de-icms-da-base-da-pis-cofins-quando-nao-se-tem-destaque-de-icms
featured_image: ''
---

Para fins de atender clientes que não destacam ICMS no lançamento, por exemplo clientes que tem Credito Presumido e não lança crédito nas entradas de matérias primas, mas deseja atender a MP1159/2023 sobre a exclusão do ICMS da Base de Cálculo PIS/COFINS foi criada os seguintes parâmetros:

No Cadastro do documentos em **Elementos Fundamentais – Tipos de Documentos – Compras – Notas Fiscais **, na Aba** Partes Documento/Tributação – PIS/COFINS **a Flag (Check box)**PIS/COFINS ICMS Exclusão Presumido**, ao marcar esta Flag (Check box) o sistema vai alimentar nas Abas PIS/COFINS do lançamento da nota o campo Valor ICMS, fazendo com que o sistema Calcule ICMS (Não esquecer de deixar as tributações das Alíquotas corretas nas UFs) e após calcular o ICMS neste campo o sistema vai Deduzir da Base PIS/COFINS. Segue Exemplos Abaixo um compra oriunda da UF ES:

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/12/Presumido-1.png)

**Imagem 01**

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/12/Presumido-2.png)

**Imagem 02**

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/12/Presumido-3.png)

**Imagem 03**

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/12/Presumido-4.png)

**Imagem 04**

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/12/Presumido-5.png)

**Imagem 05**

**Obs: Importante não esquecer de Deixa a parametrização ok na tributação Entrada para fins que a regra encontre as alíquotas corretas, exemplo Abaixo de um campo importante estar preenchido:**

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/12/Presumido-6.png)
