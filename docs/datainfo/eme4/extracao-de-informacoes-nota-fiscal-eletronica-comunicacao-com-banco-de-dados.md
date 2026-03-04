---
title: EME4 – Extração de Informações – Nota Fiscal Eletrônica –
  Comunicação com Banco de Dados
date: '2019-07-18'
description: EME4 – Versão 04.04.00 | Mensageria NFe – emissão, carta
  de correção e cancelamento – com comunicação através de Banco de Dados.
categories:
- EME4
tags:
- NFes
slug: extracao-de-informacoes-nota-fiscal-eletronica-comunicacao-com-banco-de-dados
featured_image: ''
---

**EME4 – Versão 04.04.00**| Mensageria NFe –**emissão, carta de correção e cancelamento** – com comunicação através de Banco de Dados.

# **Configuração**

## **Parâmetros Filial**

Elementos Fundamentais > Configurações Gerais > Parâmetros Filial

Em [ ***Nota Fiscal Eletrônica***], [***Documento NFe***], selecionar [***Emissor NFe***] =**EME4 – Banco de Dados**.

Os parâmetros caminho de saída e retorno deve ser preenchido com um caminho válido, porém o mesmo pode ser apontado para qualquer pasta da máquina, sendo utilizado apenas para criação do arquivo temporário.

**Banco de dados:** Sql server, Oracle ou Postgresql;

**Servidor:** IP do servidor do banco NFe;

**Base de dados:** nome da base de dados;

**Usuário:** usuário do banco de dados;

**Senha:** senha do usuário de acesso ao banco de dados.

Em [ **Testar Conexão** ] pode ser conferido se os dados de acesso ao banco de dados estão corretos.

![](/images/2019/07/NFE_viaBanco2-1.png)

## **Server Manager**

Cadastros> Integração

Selecionar o emitente.

Na aba [ ***ERP/TMS***] selecionar [***Forma de Integração***] =**Banco de Dados (Formato XML)** e [***Gravar*** ].

![](/images/2019/07/NFE_viaBanco1-1.png)

# **Utilização**

## **Emissão**

Extração de Informações > Nota Fiscal Eletrônica > Emissão

| Nas opções, abaixo, em [ ***Ações***], [***Atualizar dados NFe*** ], o sistema buscará os dados do banco de dados da NFe (e não dos arquivos xml): Extração de Informações > Nota Fiscal Eletrônica > Emissão, Cancelamento, Inutilização, Impressão e Carta de Correção.

Em [ ***Situação***] =**Rejeitada** possibilita enviar a NFe após ajuste de rejeição.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco3.png)

Clicar em [ ***Detalhes (F6)*** ] para consultar as ocorrências dos documentos eletrônicos.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco4.png)

Ao pressionar o botão [ ***Ações > Atualizar daddos Nfe*** ], o sistema irá atualizar o status da NFe direto do banco de dados da NFe.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco5.png)

A Nota Fiscal está com [ ***Situação Doc. Eletr.***] =**Autorizada** e a ocorrência foi adicionada ao documento.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco6.png)

Carta Correção

Extração de Informações > Nota Fiscal Eletrônica > Carta Correção

Após autorização da NFe é possível registrar a carta de correção.

Selecionar a Nota Fiscal que se deseja efetuar carta de correção e [ ***Incluir Nova Correção*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco7.png)

Em [ ***Correção*** ] preencher as informações da carta de correção.

![](/images/2019/07/NFE_viaBanco8-1.png)

Após a confirmação, o registro a carta de correção será apresentado no detalhe [ ***Ocorrências de Correção*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco9.png)

Após cadastro deve-se efetuar o envio da carta de correção.

Selecionar o registro que se deseja enviar e [ ***Enviar Carta de Correção*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco10.png)

Após envio da carta de correção será apresentada mensagem:

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco11.png)

Após envio, e caso deseje consultar se a carta de correção foi autorizada ou rejeitada, clicar em [ ***Ações***], [***Atualizar Dados NFe*** ] para consultar no banco de dados da NFe.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco12.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco13.png)

Cancelamento

Extração de Informações > Nota Fiscal Eletrônica > Cancelamento

Clicar em [ ***Detalhe (F6)*** ] para verificar as ocorrências da NFe.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco14.png)

Após gerar o cancelamento, clicar em [ ***Ações***], [***Atualizar Dados NFe*** ] para consultar no banco de dados da NFe.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco16.png)

Será mostrada a ocorrência de rejeição ou autorização de cancelamento.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/07/NFE_viaBanco17.png)

| O usuário não precisará consultar a aplicação da NF-e.

Abaixo o resultado da operação no portal da NFe, porém mostrada no EME4.

![](/images/2019/07/NFE_viaBanco18-1.png)
