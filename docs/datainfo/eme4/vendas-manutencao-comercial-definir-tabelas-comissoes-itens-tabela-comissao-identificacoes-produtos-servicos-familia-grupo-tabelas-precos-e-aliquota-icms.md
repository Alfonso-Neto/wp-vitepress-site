---
title: EME4 – Vendas – Manutenção Comercial – Definir Tabelas Comissões
  – Itens Tabela Comissão, Identificações, Produtos, Serviços, Família Grupo,
  Tabelas Preços e Alíquota ICMS
date: '2019-08-09'
description: Configurações de Itens Tabela Comissão, Identificações, Produtos, Serviços,
  Família Grupo, Tabelas Preços e Alíquota ICMS para comissões.
categories:
- EME4
- EME4 Vendas
tags:
- Comissões
slug: vendas-manutencao-comercial-definir-tabelas-comissoes-itens-tabela-comissao-identificacoes-produtos-servicos-familia-grupo-tabelas-precos-e-aliquota-icms
featured_image: ''
---

Configurações de Itens Tabela Comissão, Identificações, Produtos, Serviços, Família Grupo, Tabelas Preços e Alíquota ICMS para **comissões.**

# **Configuração**

## **Definir Tabelas Comissões**

Vendas > Manutenção Comercial > Definir Tabelas Comissões

As **tabelas de comissões** concentram a maioria das configurações referentes à comissão, sendo possível configurar o percentual de comissão que será aplicado no documento de venda, de forma genérica ou específica. Pode-se combinar representantes, clientes, vendedores e/ou supervisores com grupos de produtos, produtos, serviços, clientes, grupos de serviços, itens da tabela de preços, faixas de descontos, alíquota de ICMS, entre outros, conforme as necessidades da empresa.

As abas **Itens Tabela Comissão **,** Produtos **,** Serviços **,** Família Grupo **,** Tabelas de Preços **e** Alíquota ICMS ** possuem as configurações mais abrangentes da comissão. A aba** Identificações**, por sua vez, possui informações que tornam a configuração da comissão mais específica.

| As configurações das tabelas de comissão são consideradas conforme as **sequências de comissão (**em Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais).

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_0_TelaInicial-1024x273.png)

**Filial/Nome Filial**: código e nome da filial para a qual será configurada a tabela de comissão.

**| Filial/Nome Filial** será mostrada automaticamente caso haja apenas uma filial ativa para o usuário logado. 

**Inativo/Inativado em**: define se a tabela de comissão está (ou não) ativa e a data de inativação;

**Nome**: nome da tabela de comissão;

**Subtrair Comissão Vendedor**: define se comissão calculada para os vendedores será (ou não) subtraída do valor da comissão dos representantes nos documentos que utilizarem a tabela de comissão;

| A comissão do vendedor também pode ser configurada individualmente, isto é, para cada vendedor específico, através da aba **Identificações**.

**Início/Fim Vigência**: data de início/fim de vigência da tabela de comissão;

**Tipo Tabela**: tipo de tabela de comissão:

**Calculado **: habilita [***% Comissão Base*** ] e permite permite informar o percentual de comissão;

**Informado **: habilita [***% Comissão Base*** ] e não permite informar o percentual de comissão.

**Não Aplicar Tab. Desc. p/ Perc. Zerado**: define que será (ou não) aplicada a tabela de desconto para percentuais zerados.

# **Itens Tabela Comissão**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_1_ItensTabela-Comissao.png)

**Tipo Representante**: tipo de pessoa associado à tabela de comissão (Representante, Vendedor Interno, Vendedor Externo, Supervisor, Segundo Representante);

**Tipo**: tipo aplicado no documento de venda (Acréscimo/Desconto);

**% Faixa Des.**: percentual de desconto/acréscimo aplicado à faixa do item da tabela de comissão;

**% Fator**: percentual de comissão.

# **Identificações**

Configuração dos percentuais de comissão diferenciados por cliente, representante, supervisor ou vendedor.

![](/images/2019/08/Comissoes_TabelaComissoes_2_Identificacoes-1.png)

**Tipo Identificação**: tipo de identificação associado à tabela de comissão (Cliente, Representante, Supervisor, Vendedor);

**Identificação**: identificação associada à tabela de comissão;

| É importante lembra que, **a mesma identificação não pode constar em duas ou mais tabelas vigentes.** Ex.: uma vez associado o representante Antonio à tabela de comissões A, que está vigente, não será possível incluí-lo na tabela de comissões B. Há duas alternativas para incluir o representante Antonio à tabela B: retirá-lo da tabela A ou, ainda, tornar a tabela A não vigente.

**% Comissão Base**: percentual de comissão (conforme documento de venda que utilizar identificação e sequências de comissão);

**Subtrair Comissão Vendedor**: comissão do vendedor será subtraída da comissão do representante;

| A opção [ **Subtrair Comissão Vendedor**] (da tela principal da Tabela de Comissão)**prevalece** sobre a opção Subtrair Comissão Vendedor (da aba Identificações). No exemplo, abaixo, a comissão do vendedor não será subtraída da comissão do representante.

![](/images/2019/08/Comissoes_TabelaComissoes_2_Identificacoes_Subtrair-1.png)

**Não considerar Faixas de Desconto e Acréscimo**: considerar (ou não) comissão por faixas de desconto/acréscimo.

**Exemplo 1.**

**1.** No pedido de venda abaixo foi informado** Perc. Desconto = 7%**.

![](/images/2019/08/Comissoes_TabelaComissoes_10_DescontoAcrescimo-1.png)

**2.** Conforme os itens da tabela de comissão, Perc. Desconto = 7% está associado ao desconto de 3,2%.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_8_DescontoAcrescimo.png)

**3.**Caso o campo [**Não considerar Faixas de Desconto e Acréscimo ** ] estiver marcado, o percentual de comissão representante será**% Comissão Base** (10%) uma vez que o cálculo da comissão não considera a faixa de desconto/acréscimo.

![](/images/2019/08/Comissoes_TabelaComissoes_12_DescontoAcrescimo-1.png)

**4.**Caso o campo [**Não considerar Faixas de Desconto e Acréscimo ** ] não estiver marcado, o percentual de comissão representante será**% Comissão Base – Perc. Desconto** (10 – 3,2 = 6,8) uma vez que o cálculo da comissão considera a faixa de desconto/acréscimo.

![](/images/2019/08/Comissoes_TabelaComissoes_11_DescontoAcrescimo-1.png)

**Exemplo 2.**

**1.** Considere o mesmo pedido, mas agora o Perc. Desconto = 7% está associado ao desconto de 12% (e não 3,2%).

**2.**Nesta situação, onde **% Comissão >= % Comissão Base** (12 >= 10) não haverá percentual/valor de comissão a ser concedido ao representante.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_9_DescontoAcrescimo.png)

**Exemplo 3.**

**1.** No pedido de venda abaixo foi informado** Perc. Desconto = – 7%**. (caracterizando, na prática, um acréscimo no percentual da comissão – e não um desconto).

![](/images/2019/08/Comissoes_TabelaComissoes_14_DescontoAcrescimo-2.png)

**2.** Conforme os itens da tabela de comissão, Perc. Desconto = – 7% está associado à faixa de 1,01 até 15,0 e, portanto, % Comissão = 1%.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_13_DescontoAcrescimo.png)

**3.**Como o campo [**Não considerar Faixas de Desconto e Acréscimo ** ] não está marcado, o percentual de comissão representante será**% Comissão Base + Perc. Desconto** (10 + 1,0 = 11%) uma vez que o cálculo da comissão considera a faixa de desconto/acréscimo.

![](/images/2019/08/Comissoes_TabelaComissoes_15_DescontoAcrescimo-1.png)

**Cadastrado em**: data da associação do cliente/representante/supervisor/vendedor à tabela de comissão;

**Inativo**: situação da associação do cliente/representante/supervisor/vendedor à tabela de comissão;

**Inativado em**: data de inativação da associação do cliente/representante/supervisor/vendedor à tabela de comissão.

| Identificações, famílias de grupos de produtos, produtos, serviços, entre outros itens associadas a uma tabela de comissão **não podem ser excluídos**, apenas inativados.

## **Família Grupo Produto**

Configuração dos percentuais de comissão diferenciados por cliente, representante, supervisor ou vendedor e família do grupos de produtos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_2_1_Identificacoes_FamiliaGrupoProduto.png)

**Família Grupo Produto**: família do grupo de produtos associado à tabela de comissão;

**% Comissão Base**: percentual de comissão da família do grupo de produtos associado à tabela de comissão;

**Cadastrado em**: data da associação do grupo da família do grupo de produtos à tabela de comissão;

**Inativo**: situação da associação da família do grupo de produtos à tabela de comissão;

**Inativado em**: data da inativação da associação da família do grupo de produtos à tabela de comissão.

## **Produto**

Configuração dos percentuais de comissão diferenciados por cliente, representante, supervisor ou vendedor e produto.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_2_2_Identificacoes_Produto.png)

**Produto**: produto associado à tabela de comissão;

**% Comissão Base**: percentual de comissão do produto associado à tabela de comissão;

**Cadastrado em**: data da associação do produto à tabela de comissão;

**Inativo**: situação da associação do produto à tabela de comissão;

**Inativado em**: data de inativação da associação do produto à tabela de comissão.

## **Serviço**

Configuração dos percentuais de comissão diferenciados por cliente, representante, supervisor ou vendedor e serviço.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_2_3_Identificacoes_Servico.png)

**Serviço**: serviço associado à tabela de comissão;

**% Comissão Base**: percentual de comissão do serviço associado à tabela de comissão;

**Cadastrado em**: data da associação do serviço à tabela de comissão;

**Inativo**: situação da associação do serviço à tabela de comissão;

**Inativado em**: data da inativação da associação do serviço à tabela de comissão.

## **Cliente**

Configuração dos percentuais de comissão diferenciados por representante, supervisor ou vendedor e cliente.

![](/images/2019/08/Comissoes_TabelaComissoes_2_4_Identificacoes_Cliente-1.png)

**Cliente**: cliente associado à tabela de comissão;

**% Comissão Base**: percentual de comissão do cliente associado à tabela de comissão;

**Cadastrado em**: data da associação do cliente à tabela de comissão;

**Inativo**: situação da associação do cliente à tabela de comissão;

**Inativado em**: data da inativação da associação do cliente à tabela de comissão.

## **Família Grupo Serviço**

Configuração dos percentuais de comissão diferenciados por cliente, representante, supervisor ou vendedor e família do grupo de serviços.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_2_5_Identificacoes_FamiliaGrupoServico.png)

**Família Grupo Serviço**: família do grupo de serviços associada à tabela de comissão;

**% Comissão Base**: percentual de comissão da família do grupo de serviços associada à tabela de comissão;

**Cadastrado em**: data da associação da família do grupo de serviços à tabela de comissão;

**Inativo**: situação da associação da família do grupo de serviços à tabela de comissão;

**Inativado em**: data da inativação da associação da família de serviços à tabela de comissão.

## **Desconto de Verbas**

Configuração dos percentuais de comissão diferenciados por cliente, representante, supervisor ou vendedor e desconto de verbas.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_2_6_Identificacoes_DescontoVerbas.png)

**Desconto de Verbas**: desconto de verbas associado à tabela de comissão;

**% Desconto**: percentual do desconto de verba associado à tabela de comissão. O percentual de desconto de verbas é aplicado sobre a base de cálculo da comissão.

## **Tabela Preço Produto**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_2_7_Identificacoes_TabelaPrecoProduto.png)

**Item Tabela**: item da tabela de preços de produtos associado à tabela de comissão;

**Lista Preços**: lista de preços associada à tabela de comissão;

**Produto**: produto associado à tabela de comissão;

**% Comissão Base**: percentual de comissão da tabela de preços de produtos associada à tabela de comissão;

**Cadastrado em**: data da associação da tabela de preços de produtos à tabela de comissão;

**Inativo**: situação da associação da tabela de preços de produtos à tabela de comissão;

**Inativado em**: data da inativação da associação da tabela de preços de produtos à tabela de comissão.

# **Produtos**

Configuração dos percentuais de comissão diferenciados por produtos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_3_Produtos.png)

**Produto**: produto associado à tabela de comissão;

**% Comissão Base**: percentual de comissão do produto associado à tabela de comissão;

**Cadastrado em**: data da associação do produto à tabela de comissão;

**Inativo**: situação da associação do produto à tabela de comissão;

**Inativado em**: data de inativação da associação do produto à tabela de comissão.

# **Serviços**

Configuração dos percentuais de comissão diferenciados por serviços.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_4_Servicos.png)

**Serviço**: serviço associado à tabela de comissão;

**% Comissão Base**: percentual de comissão do serviço associado à tabela de comissão;

**Cadastrado em**: data da associação do serviço à tabela de comissão;

**Inativo**: situação da associação do serviço à tabela de comissão;

**Inativado em**: data de inativação da associação do serviço à tabela de comissão.

# **Família Grupo**

Configuração dos percentuais de comissão diferenciados por famílias de grupo de produtos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_5_FamiliaGrupo.png)

**Família Grupo Produto**: família de grupo de produtos associada à tabela de comissão;

**% Comissão Base**: percentual de comissão da família de grupo de produtos associada à tabela de comissão;

**Cadastrado em**: data da associação da família de grupo de produtos à tabela de comissão;

**Inativo**: situação da associação da família de grupo de produtos à tabela de comissão;

**Inativado em**: data de inativação da associação da família de grupo de produtos à tabela de comissão.

# **Tabelas Preços**

Configuração dos percentuais de comissão diferenciados por tabelas de preços.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_6_TabelasPrecos.png)

**Item Tabela**: tabela de preços associada à tabela de comissão;

**% Comissão Base**: percentual de comissão da tabela de preços associada à tabela de comissão;

**Cadastrado em**: data da associação da tabela de preços à tabela de comissão;

**Inativo**: situação da associação da tabela de preços à tabela de comissão;

**Inativado em**: data de inativação da associação da tabela de preços à tabela de comissão.

# **Alíquota ICMS**

Configuração dos percentuais de comissão diferenciados por alíquotas de ICMS.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/08/Comissoes_TabelaComissoes_7_AliquotaICMS.png)

**Alíquota ICMS**: alíquota de ICMS associada à tabela de comissão;

**% Comissão Base**: percentual de comissão da alíquota de ICMS associada à tabela de comissão;

**Cadastrado em**: data da associação da da alíquota de ICMS à tabela de comissão;

**Inativo**: situação da associação da alíquota de ICMS à tabela de comissão;

**Inativado em**: data de inativação da associação da alíquota de ICMS à tabela de comissão.
