---
title: BRConselhos – Financeiro – Recebimentos.
date: '2023-07-17'
description: 'Introdução Este manual orienta na utilização de Recebimentos. Esta funcionalidade
  permite registrar, acompanhar e liquidar débitos de forma organizada e segura. Além
  disso, no parâmetro financeiro, a partir da versão 03.39.09, foi disponibilizado
  o campo “Tipo Baixa Parcelamento” com os valores “Normal”
  e “Simplificada/Proporcional” (padrão: Normal). O sistema só realizará
  a baixa pelo modo “Simplificada/Proporcional” … Ler mais'
categories:
- _Índice Documentação
- BR Conselhos
- BRC
- Financeiro
tags:
- 03.39.09
slug: brconselhos-financeiro-recebimento
featured_image: ''
---

# **Introdução**

Este manual orienta na utilização de Recebimentos. Esta funcionalidade permite registrar, acompanhar e liquidar débitos de forma organizada e segura. Além disso, no parâmetro financeiro, a partir da versão 03.39.09, foi disponibilizado o campo “Tipo Baixa Parcelamento” com os valores “Normal” e “Simplificada/Proporcional” (padrão: Normal). O sistema só realizará a baixa pelo modo “Simplificada/Proporcional” se não existirem baixas nas parcelas da renegociação; caso existam, executará a baixa “Normal”.

## **Recebimento de Débitos**

O recebimento de Débitos ocorre tanto pela Posição Financeira **Financeiro > Posição Financeira> Seleção do Título através do Filtro > Botão Recebimentos** no Grid**,**quanto em** Financeiro > Contas a Receber > Seleção do Título > Recebimentos**:

[![](/images/2023/07/2023-07-17_10h19_21-2.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_10h19_21-2.png) [![](/images/2023/07/2023-07-17_10h20_45-1.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_10h20_45-1.png)

Ao selecionar a funcionalidade de recebimento, o sistema abre uma nova tela, onde devemos informar os campos: **Carteira, Histórico, Forma de liquidação** e depois clicar no botão “adicionar” onde irá carregar o campo **Forma de Liquidação **, então deve-se clicar em** Salvar e Fechar** para que o recebimento seja efetuado:

[![](/images/2023/07/2023-07-17_10h29_16.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_10h29_16.png) 

Ao **Salvar e Fechar **, o sistema altera a situação do título para** Pago**:

[![](/images/2023/07/2023-07-17_10h31_49.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_10h31_49.png)

Em **Acréscimos e Descontos** e **Informações da Liquidação**, conseguimos ter acesso as informações de Valores atualizáveis (Mora, Multa, Juros, Desconto) sobre os títulos:

[![](/images/2023/07/2023-07-17_10h45_25.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_10h45_25.png)

[![](/images/2023/07/2023-07-17_10h49_24.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_10h49_24.png)

Ainda dentro das informações gerais do título, temos os movimentos do título, onde podemos observar as movimentações do título:

[![](/images/2023/07/2023-07-17_11h00_01.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_11h00_01.png) [![](/images/2023/07/2023-07-17_11h04_35.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_11h04_35.png)

Dentro dos **Movimentos > Selecionar Movimento > Borderô de recebimento > Selecionar Borderô **, deve-se selecionar o borderô e na coleção**“Itens”**, alterar a situação do recebimento de**“Pendente”**para**“Quitado” e Salvar / Salvar e Fechar:**

[![](/images/2023/07/2023-07-17_11h07_47.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_11h07_47.png) [![](/images/2023/07/2023-07-17_11h11_43.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/07/2023-07-17_11h11_43.png)

## **Parâmetro Financeiro: “Tipo Baixa Parcelamento” com o valor “Simplificada/Proporcional”**

A partir da versão 03.39.09, foi disponibilizada uma nova rotina de baixa/liquidação de renegociações, ativada pelo parâmetro “Tipo Baixa Parcelamento” no módulo financeiro, que possui os valores “Normal” e “Simplificada/Proporcional” (padrão: Normal). Após ativar o parâmetro, o sistema só realizará a baixa pelo novo formato se não houver baixas nas parcelas da renegociação; caso contrário, executará a baixa Normal.

Em Interno > Parâmetros > Financeiro > Parâmetros do módulo Financeiro > Aba: Renegociação > Campo: Tipo Baixa Parcelamento com o valor “Simplificada/Proporcional”.

![](/images/2023/07/1.png)

Esta rotina pode ser aplicada a todas as formas de baixa. A seguir, exemplos de Baixa Manual de Renegociação e Baixa de Vários Títulos de Renegociação.

### **Recebimento manuais de Renegociações**

Financeiro > Renegociação Simplificada > Selecionado títulos para renegociar > Avançar.

![](/images/2023/07/6.png)

![](/images/2023/07/7.png)

Financeiro > Posição financeira > Posição Financeira > Selecionado título gerado a partir da renegociação > Recebimentos

![](/images/2023/07/8-1.png)

![](/images/2023/07/9.png)

Em contas a receber > selecionado o título pago > Movimentos da parcela > a parcela está com baixa manual

![](/images/2023/07/10-1.png)

### **Recebimento de vários títulos de Renegociações**

Financeiro > Posição financeira > Posição Financeira > Selecionado mais de um título gerado a partir da Renegociação > Recebimentos.

![](/images/2023/07/12-1.png)

![](/images/2023/07/13.png)

De acordo com a  **Lei** nº 13.709 (**Lei** Geral de Proteção de Dados – **LGPD**)

**T*odo conteúdo relacionado à BRConselhos**©**, incluindo, sem limitação, o texto, Ícones de botões, imagens de software, scripts, gráficos, recursos interativos e o link (“Conteúdo”) bem como as marcas e logotipos de clientes de conselhos, pertencem ou são licenciados à BRConselhos**©** e estão protegidos por legislação. É expressamente proibida a cópia ou utilização indevida deste material no ambiente externo sem a prévia autorização do BRConselhos**©**. Você automaticamente assumirá a responsabilidade civil e/ou criminal por qualquer utilização indevida do conteúdo e marca do Produto BRConselhos**©.*
