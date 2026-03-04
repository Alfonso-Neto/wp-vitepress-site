---
title: 'EME4 – Vendas – Notas Fiscais Vendas – Registrar Notas Fiscais
  : Importação de Notas Fiscais'
date: '2022-07-12'
description: EME4 – Versão 05.12.00 | Geração de Notas Fiscais com importação
  de CSV
categories:
- EME4
- EME4 Vendas
- Sem categoria
tags:
- Importações
- NotasFiscaisVendas
slug: eme4-vendas-notas-fiscais-vendas-registrar-notas-fiscais-importacao-de-notas-fiscais
featured_image: ''
---

**EME4 – Versão 05.12.00** | Geração de Notas Fiscais com importação de CSV

# **Cenário de Uso**

Vendas > Notas Fiscais Vendas> Registrar Notas Fiscais

O processo terá início com o [**registro de pedido de vendas**] para cliente com CNPJ previsto, [**arquivo_importação**].

![](/images/2022/07/20220310587_165721528262c7193257dd0.png)

No [**arquivo_importação **]**,** podemos visualizar campo informando o CNPJ do cliente, mencionado anteriormente.

![](/images/2022/07/20220310587_165721528262c719325897d.png)

# **Importação**

Vendas > Notas Fiscais Vendas > Importar Faturamento de Estimativas de Cobrança > Importar Faturamento de Estimativas de Cobrança.

Processo de importação, através do caso de uso [**Importar Faturamento de Estimativas de Cobrança **]**>> Importar Faturamento de Estimativas de Cobrança**). Informar: **Arquivo de importação** > **Tipos de Documentos Pedido** > **Tipo de Documento NF** > **Data Emissão Nota Venda.**

![](/images/2022/07/20220310587_165721528262c7193259514.png)

Com os parâmetros informados, usamos a ação [**Carregar arquivo de importação**] para popular o grid de pré-visualização do faturamento.

![](/images/2022/07/20220310587_165721528262c719325a337.png)

Para cada registro do grid de pré-visualização devemos informar o numero do pedido na coluna [**N° Contrato/Pedido Previsto Contratado**], ao informar o número do pedido a coluna à faturar é marcada automaticamente.

![](/images/2022/07/20220310587_165721528262c719325ba20-1.png)

Após a [**seleção dos pedidos de venda e a definição dos registros**]**,**serão faturados através da [** coluna a faturar**].

![](/images/2022/07/20220310587_165721528262c719325c858.png)

Executar a importação através da [**ação importar**]**.**

![](/images/2022/07/20220310587_165721528262c719325d819.png)

# **Ocorrências**

**Vendas**>** Notas Fiscais Vendas**>** Importar Faturamento de Estimativas de Cobrança**>** Ocorrências de Importação de Cobrança Intrum**

Caso de uso em que podemos visualizar os dados de cada registro importado, com [**informações do pedido utilizado**] como referência e [**número de nota fiscal gerada**].

![](/images/2022/07/20220310587_165721528262c719325ee3a.png)

Nessa imagem visualizamos caso de [**registro que não foi importado por falta de saldo no pedido**].

![](/images/2022/07/20220310587_165721528262c719325fb26.png)

# **Exemplo**

**Vendas**>** Notas Fiscais Vendas**> ** Registrar Notas Fiscais**

Reprodução de [**Nota Fiscal gerada a partir do arquivo de importação**].

![](/images/2022/07/20220310587_165721528262c71932603f2.png)

![](/images/2021/09/LogoGesti.png) 20220310587
