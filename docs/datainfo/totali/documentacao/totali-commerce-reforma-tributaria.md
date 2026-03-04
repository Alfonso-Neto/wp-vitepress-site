---
title: Totali Commerce – Reforma Tributária
date: '2025-11-04'
description: 'Totali Commerce: A partir da versão 7.0 r0 – Totali Totali PoS:
  A partir da versão 16.0 r0'
categories:
- Documentação
- Totali
- Totali Commerce
tags:
- Totali Reforma Tributária
slug: totali-commerce-reforma-tributaria
featured_image: ''
---

**Totali Commerce: A partir da versão 7.0 r0 –Totali Totali PoS: A partir da versão 16.0 r0**

# **Configuração**

## Totali Commerce Web

Opções de uso: Geral e Filial

Ativar o parâmetro **[IVA_DATAATIVACAO‘,**‘** Data para ativar os cálculos de IVA (CBS/IBS/IS)? Dados cadastrais serão validados**.] e definir uma data para início da geração das tags referentes à reforma tributária. O início obrigatório será a partir de 01/01/2026.

![](/images/2025/11/Parametro_Data_Ativar_Calculo_IVA-1.png)

Ativar o parâmetro **[IVA_MANTER_COF’,**‘** Não excluir COFINS da base de cálculo do CBS/IBS?**], caso deseje que o valor do COFINS seja mantido na base de cálculo do IBS/CBS.

![](/images/2025/04/Importante-1.png)

A padrão do sistema é esse parâmetro desativado, o que significa que o valor do COFINS será sempre deduzido.

![](/images/2025/11/Parametro_IVA_MANTER_COF.png)

Ativar o parâmetro **[IVA_MANTER_PIS’,**‘** Não excluir PIS da base de cálculo do CBS/IBS?**], caso deseje que o valor do PIS seja mantido na base de cálculo do IBS/CBS.

![](/images/2025/04/Importante-1.png)

A padrão do sistema é esse parâmetro desativado, o que significa que o valor do PIS será sempre deduzido.

![](/images/2025/11/Parametro_IVA_MANTER_PIS.png)

Ativar o parâmetro **[IVA_MANTER_ICMS_ISS’,**‘** Não excluir ICMS/ISS da base de cálculo do CBS/IBS?**], caso deseje que os valores do ICMS/ISS sejam mantidos na base de cálculo do IBS/CBS.

![](/images/2025/04/Importante-1.png)

A padrão do sistema é esse parâmetro desativado, o que significa que o valor do PIS será sempre deduzido.

![](/images/2025/11/Parametro_IVA_MANTER_ICMS_ISS.png)

## Totali Config

Vendas > Natureza

Defina a Classificação Tributária para cada Natureza de operação. Consulte seu contador para informações precisas. Essa configuração será utilizada como **PADRÃO** na emissão de documentos fiscais.

![](/images/2025/11/Classificacao_Tributaria_Natureza.png)

Produtos > Impostos > IVA > CBS

Cadastre a alíquota que será usada no cadastro de produtos.

![](/images/2025/11/Cadastra_CBS.png)

Produtos > Impostos > IVA > IBS

Cadastre a alíquota que será usada no cadastro de produtos.

![](/images/2025/11/Cadastra_IBS.png)

Cadastre a alíquota de CBS por Filial, que será usado caso o produto não tenha alíquotas cadastradas e definidas.

Outros > Filiais > Tributação > Geral

![](/images/2025/11/Alterar_Descricao_CBS_TTConfig.png)

Defina a alíquota Estadual de IBS, a qual será usada caso não tenha sido definida a alíquota no cadastro do produto.

Venda > UF/ICMS/IVA

![](/images/2025/11/Cadastra_IBS_Por_UF.png)

## Totali Backoffice

Principal > Produtos> Cadastro > Impostos > aba [Federais] – **OPCIONAL**

Defina a Classificação Tributária do produto, conforme a orientação do seu contador. Essa configuração é **OPCIONAL **, visto que a Classificação Tributária padrão, será a da** Natureza**, conforme informado acima.

![](/images/2025/04/Importante-1.png)

Caso algum produto exija uma Classificação Tributária específica na venda, essa configuração se torna obrigatória, para que o sistema faça a emissão do documento fiscal privilegiando o que está configurado no cadastro do produto.

![](/images/2025/11/Classificacao_Tributaria_01.png)

Principal > Produtos> Cadastro > Impostos > coluna [% Aliq. IBS] – **OPCIONAL**

Selecione o percentual cadastrado, conforme a orientação do seu contador. A alíquota padrão será o percentual definido por UF, conforme informado anteriormente.

![](/images/2025/11/Classificacao_Tributaria_02.png)

Principal > Produtos> Manutenção

Nesta tela é possível fazer as configurações de [Classificação Tributária] e [% Aliq. IBS] de todos os produtos ou de grupos de produtos ao mesmo tempo.

![](/images/2025/11/Classificacao_Tributaria_03.png)

![](/images/2025/11/Classificacao_Tributaria_04.png)

[**![](/images/2021/09/LogoGesti.png)**2025113039](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025098146)
