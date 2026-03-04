---
title: EME4 – Produção – Ordem de Produção – Importar Ordem Produção XML
  – Importar Ordem Produção
date: '2021-08-03'
description: EME4 – Versão 05.06.01 | Importação de Ordem de Produção através
  de arquivo XML.
categories:
- Coonagro
- EME4
- Produção
tags:
- Importações
- OrdensProdução
- XMLs
slug: producao-ordem-de-producao-importar-ordem-producao-xml-importar-ordem-producao
featured_image: ''
---

**EME4 – Versão 05.06.01**| Importação de **Ordem de Produção** através de arquivo XML.

# **Utilização**

## **Importar Ordem Produção**

Produção > Ordem de Produção > Importar Ordem Produção XML > Importar Ordem Produção

Informar [ ***Filial***] e [***Caminho Arquivo XML***] e [***Importar*** ].

![](/images/2021/08/OP_XML-2a.png)

Mensagens serão mostradas indicando sucesso na importação (em verde) ou erros (em vermelho).

![](/images/2021/08/OP_XML-14b.png)

![](/images/2021/08/OP_XML-14a.png)

### **Importação com Sucesso**

Após a importação do arquivo XML com sucesso:

- o arquivo é renomeado com “_” e copiado para a pasta [ ***Lidos*** ] e;
- a Ordem de Produção já pode ser consultada em Produção > Ordem de Produção > Registrar Ordem Produção.

![](/images/2021/08/OP_XML-15.png)

### **Importação com Erros**

Após a importação do arquivo XML com erros:

- o arquivo é renomeado para extensão “_ERRO”.

Possíveis mensagens de erros na importação do arquivo XML e suas causas:

**Pedido de Venda  não encontrado ou sem composições definidas.**

- O pedido (tag **PEDIDO)** não foi encontrado no ERP (Vendas > Pedidos Vendas > Registrar Pedidos Vendas) ou;
- O pedido (tag **PEDIDO)** foi encontrado no ERP (Vendas > Pedidos Vendas > Registrar Pedidos Vendas), mas o produto deste pedido não possui composição.

**Não encontrada configuração para o tipo  informado no XML.**

- O tipo de documento (tag **TIPO)** não foi encontrado no ERP (Produção > Ordem de Produção > Importar Ordem Produção XML > Configurações Importação Ordem Produção).

**Não encontrada a Máquina .**

- A máquina (tag **MAQUINA)** não foi encontrada no ERP (Produção > Máquinas de Produção).

Esta verificação é realizada caso [ ***Mostrar Máquinas Produção***] (Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção) esteja marcado. Caso [***Mostrar Máquinas Produção***] esteja desmarcado o valor atribuído à tag** MAQUINA**, inclusive branco/vazio, será ignorado.

![](/images/2021/08/OP_XML-9.png)

**Total quantidade do pedido difere do total da quantidade da produção.**

- O pedido (tag **PEDIDO)**foi encontrado no ERP (Vendas > Pedidos Vendas > Registrar Pedidos Vendas), mas a quantidade do pedido é diferente da quantidade do XML (tag** QTD).**

## **Tags para importação do XML**

![](/images/2021/08/OP_XML-1a-1.png)

**CNPJTRANSP** – CNPJ/CPF da transportadora (Elementos Fundamentais > Relacionamentos > Transportadoras).

**NOMETRANSP** – Nome da transportadora.

![](/images/2021/08/OP_XML-3-1.png)

**CPFMOTORISTA** – CNPJ/CPF do motorista (Elementos Fundamentais > Relacionamentos > Motoristas).

**NOMEMOTORISTA** – Nome do motorista.

![](/images/2021/08/OP_XML-4-1.png)

| Ao efetuar a importação, caso **Motorista/Transportadora** não forem encontrados pelo CPF/CNPJ será feita a inclusão da Pessoa Física/Jurídica e dos Papéis (Motorista/Transportadora) através das tags **NOMETRANSP** e**NOMEMOTORISTA**.

**CENTRO** – código alternativo do cliente (Elementos Fundamentais > Relacionamentos > Clientes).

Ao localizar o pedido de vendas no ERP será utilizado o cliente do pedido de venda. Assim, o valor atribuído à tag **CENTRO,** inclusive brancos/vazios, será ignorado.

![](/images/2021/08/OP_XML-5-1.png)

**FORNECIMENTO –** não se aplica.

**UFVEICULO**– UF do veículo que constará nas abas [***Dados Entrega***], [***Placa dos Veículos*** ] (Produção > Ordem de Produção > Registrar Ordem Produção).

**PLACA** – Placa do veículo.

**PLACACARRETA** – Placa da carreta.

**PEDIDO** – número do pedido de vendas (Vendas > Pedidos Vendas > Registrar Pedidos Vendas).

Ao localizar o pedido de vendas no ERP serão utilizados o material/composição do pedido de venda e a quantidade do XML (tag **QTD_TOT **). Assim, os valores atribuídos às tags** MATERIAL,DESC_MAT** e de **composição**, inclusive brancos/vazios, serão ignorados.

**IMPORTANTE**

– Pedido de vendas deve ter apenas um produto.
– O produto do pedido de vendas deve ter composição.
– O almoxarifado da importação será o padrão do papel produto.
– Pode-se utilizar “n” vezes o mesmo pedido de vendas na importação (ex.: inclusão de ordens de produção com quantidades parciais).

![](/images/2021/08/OP_XML-6-1.png)

![](/images/2021/08/OP_XML-7.png)

**MAQUINA** – Máquina (Produção > Máquinas de Produção).

![](/images/2021/08/OP_XML-8.png)

**TIPO** – Tipo de documento (Produção > Ordem de Produção > Importar Ordem Produção XML > Configurações Importação Ordem Produção).

![](/images/2021/08/OP_XML-10.png)

![](/images/2021/08/OP_XML-11.png)

![](/images/2021/08/OP_XML-12.png)

**DATA_INICIO**– data que constará no cabeçalho da Ordem de Produção (Produção > Ordem de Produção > Registrar Ordem Produção), campo [***Programação Produção*** ].

**MATERIAL**– código alternativo do produto papel vendas (Elementos Fundamentais > Produtos > Famílias Produtos) vinculado à tag **CENTRO.**

![](/images/2021/08/OP_XML-13-1.png)

**DESC_MAT** – descrição do produto papel vendas.

**QTD_TOT** – quantidade de produtos.

**UN_TOT** – unidade de medida do produto.

**OBS_EMB** – não se aplica.

**OBS_PRD**– observação que constará no cabeçalho da Ordem de Produção (Produção > Ordem de Produção > Registrar Ordem Produção), campo [***Observação*** ].

**SACARIA**– tipo de produção/sacaria  do Pedido de Vendas (Vendas > Pedidos Vendas > Registrar Pedidos Vendas), abas [***Auditoria Teores***], [***Geral***], campo [***Tipo de Produção*** ].

Ao localizar o pedido de vendas no ERP será utilizado o tipo de produção/sacaria do pedido de venda. Assim, o valor atribuído à tag **SACARIA** será ignorado.

Caso o valor atribuído à tag **SACARIA** seja <branco/nulo> será considerado o tipo de produção/sacaria padrão “** Formulado Ensacado – CONTRATOS**“.

![](/images/2021/08/OP_XML-20a.png)

## **Registrar Ordem Produção**

Produção > Ordem de Produção > Registrar Ordem Produção

Ordem de produção incluída a partir da importação do arquivo XML:

**Programação Produção** e **Observação** do XML conforme tags **DATA_INICIO** e**OBS_PRD**.

**Produto** e **Composição/Matéria-Prima** do Pedido de Venda.

![](/images/2021/08/OP_XML-16-1.png)

![](/images/2021/08/OP_XML-18.png)

**Quantidade** do XML conforme tag **QTD_TOT**.

![](/images/2021/08/OP_XML-17.png)

**Máquina** do XML conforme tag **MAQUINA**.

![](/images/2021/08/OP_XML-19.png)

**Tipo de Produção** do Pedido de Venda.

![](/images/2021/08/OP_XML-20.png)

**Transportadora** e **Motorista** do XML conforme tags **CNPJTRANSP** e**CPFMOTORISTA**.

![](/images/2021/08/OP_XML-21-1.png)

**Estado(UF)Veículo **,** Placa Veículo **e** Placa Carreta ** do XML conforme tags** UFVEICULO **,** PLACA **e** PLACACARRETA.**

![](/images/2021/08/OP_XML-22-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2021073402 – 2019095243
