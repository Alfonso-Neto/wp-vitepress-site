---
title: NFe EME4 – Utilização
date: '2018-12-28'
description: Utilização da NFe EME4.
categories:
- NFe
tags:
- NFes
slug: nfe-eme4-utilizacao
featured_image: ''
---

Utilização da **NFe EME4**.

# **Utilização**

## **NF-e Monitor**

Acessar o monitor através do link `http://localhost:PORTA/nfe`.

| A **porta** informada no link é a mesma configurada na instalação do **Tomcat**.

Ao efetuar o login é possível consultar [ ***Situação*** ] das Notas Fiscais emitidas.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-26.png)

### **Relatórios**

#### **Envio de Notas Fiscais**

Relatórios > Envio de Notas Fiscais

Lista informações sobre as Notas Fiscais emitidas.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-27.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-28.png)

#### **Numeração para Inutilização**

Relatórios > Numeração para Inutilização

Lista numeração das Notas Fiscais que devem ser inutilizadas.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-29.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-30.png)

### **Status**

#### **Comunicação SEFAZ**

Status > Comunicação SEFAZ

Apresenta a situação do emitente e do SEFAZ.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-31.png)

### **Operações**

#### **Envio de Notas Fiscais**

Operações > Envio de Notas Fiscais

Permite consultar [ ***Situação*** ] das Notas Fiscais emitidas.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-32.png)

Ao clicar em  [ ***Abrir*** ] é possível visualizar um resumo da Nota Fiscal.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-33.png)

- **Cancelar**: permite cancelar a Nota Fiscal.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-35-e1617127760985.png)

- **Reprocessar:** envia novamente a Nota Fiscal à SEFAZ.

- **Enviar E-mail:** envia novamente a Nota Fiscal por e-mail (conforme e-mail padrão definido para envio da NFe no cadastro do destinatário).

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-36-e1617127798973.png)

- **Retornar ERP:** volta ao ERP que emitiu a Nota Fiscal.

- **Imprimir:** imprime a DANFE.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-37.png)

- **XML:** exporta/efetua o download do arquivo XML da Nota Fiscal.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-39.png)

| A **ação dos botões** destacados abaixo é efetuada nas notas selecionadas.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-48.png)

O botão [ ***Alterar filtro*** ] permite definir quais Notas Fiscais devem ser listadas/enviadas.

Também é possível [ ***Imprimir***], gerar [***Relatório PDF***] e [***Exportar XML*** ] das Notas Fiscais que contemplam os filtros definidos.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-49.png)

#### **Inutilização de Numeração**

Operações > Inutilização de Numeração

Ao clicar em [ ***Inutilizar numeração*** ] é possível inutilizar uma numeração.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-40.png)

Após ser requerida a inutilização da Nota Fiscal, esta constará na Listagem de Numerações Inutilizadas.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-41.png)

Clicar em [ ***Abrir***] para consultar os detalhes da inutilização e [***Retornar ERP*** ] para voltar ao ERP.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-43.png)

### **Estatísticas**

#### **Resumo por Status**

Estatísticas > Resumo por Status

Lista [ ***Quantidade***] e [***Percentual***] de cada [***Status*** ] da Nota Fiscal.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-44.png)

## **Integração via Banco de Dados**

### **Parâmetros Filial**

Elementos Fundamentais > Configurações Gerais > Parâmetros Filial

Em [ ***Emissor NFe***] selecionar [**EME4 – Banco de Dados** ].

O [ ***Caminho Saída***] e [***Caminho Retorno*** ] devem ser válidos, porém os mesmos podem ser quaisquer pastas, uma vez que serão utilizados apenas para criação do arquivo temporário.

| Caso [ ***Caminho Saída*** ] seja inválido, ao tentar gravar a Nota Fiscal de Venda e salvar o arquivo XML será mostrada mensagem. No entanto, apesar da mensagem de erro, a Nota Fiscal será gravada e aparecerá para consulta na mesma estação/usuário.

Informar [ ***Banco de Dados***] (SQL Server, Oracle ou Postgresql), [***Servidor***], [***Base de Dados***], [***Usuário***] e [***Senha*** ].

Clicar em [ ***Testar Conexão*** ] para verificar se as informações estão corretas e se a conexão com o Banco de Dados da NFe é realizada com sucesso.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco2.png)

### **Integração**

Cadastros >  Integração

Selecionar [ ***Emitente***], clicar na aba [***ERP/TMS***] e selecionar [***Forma de Integração***] =**Banco de dados (formato XML)**.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco1.png)

## **EME4**

### **Emissão**

Extração de Informações > Nota Fiscal Eletrônica > Emissão

| Ao clicar em [ ***Ações***], [***Atualizar Dados NFe*** ], o sistema irá buscar os dados direto do banco de dados da NFe (e não dos arquivos XML).

Em [ ***Situação***] é possível selecionar** Não Enviadas **,** Enviadas, Rejeitadas **(caso seja necessário enviar após ajuste de rejeição) e** Todas.**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco3-e1617128480682.png)

Clicar em [ ***Detalhes (F6*** ] para consultar as ocorrências dos documentos eletrônicos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco4.png)

Ao clicar em [ ***Ações***], [***Atualizar Dados NFe*** ], o sistema irá atualizar o status da NFe, buscando a informação atualizada direto do banco de dados da NFe.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco5.png)

No exemplo, abaixo, tem-se uma Nota Fiscal Autorizada e sua ocorrência.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco6.png)

### **Carta de Correção**

Extração de Informações > Nota Fiscal Eletrônica > Carta de Correção

Caso seja necessário, após a autorização da NFe, é possível selecionar a Nota Fiscal e [ ***Incluir Nova Correção*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco7.png)

Ao clicar em [ ***Sim***], na aba [***Correção***], deve-se informar [***Correção***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco8.png)

Após [ ***Confirmar***], a carta de correção será apresentada no detalhe [***Ocorrências de Correção*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco9.png)

Após o cadastro deve-se, então, [ ***Enviar Carta de Correção*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco10.png)

Após envio da carta de correção será apresentada a mensagem:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco11-e1617129072634.png)

Após o envio, para consultar se a carta de correção foi autorizada ou rejeitada, clicar em [ ***Ações***], [***Atualizar Dados NFe*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco12.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco13.png)

### **Cancelamento**

Extração de Informações > Nota Fiscal Eletrônica > Cancelamento

Clicar em [ ***Detalhes (F6*** ] para consultar as ocorrências do documento eletrônico.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco14.png)

Selecionar [ ***Série***], [***Histórico***], informar [***Justificativa***] e clicar em [***Gerar*** ].

Após gerar o cancelamento pode-se clicar em [ ***Ações***], [***Atualizar Dados NFe*** ] para consultar no banco de dados da NFe.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco16.png)

Após [ ***Atualizar Dados NFe*** ] tem-se a ocorrência de rejeição ou autorização de cancelamento.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco17.png)

O resultado da operação está disponível no Portal da NFe, podendo-se, no entanto, consultar todas as informações no EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco18-e1617129629438.png)
