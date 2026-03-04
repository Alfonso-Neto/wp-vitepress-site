---
title: BRConselhos – Documentos GED – Tipo assunto obrigatório na inclusão
  manual.
date: '2024-07-22'
description: Funcionalidade disponível a partir da versão 03.40.00.  Introdução Este
  manual é referente ‘Documentos GED’ que fornece orientações sobre a
  implementação de um novo parâmetro que influencia o preenchimento do campo ‘Tipo
  de Assunto’. Este guia apresenta o impacto desse parâmetro e orienta sobre
  o uso do campo.
categories:
- BR Conselhos
- BRC
- GED
tags:
- '03.40'
slug: brconselhos-documentos-ged-tipo-assunto-obrigatorio-na-inclusao-manual
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.40.00.**

## Introdução

Este manual é referente ‘Documentos GED’ que fornece orientações sobre a implementação de um novo parâmetro que influencia o preenchimento do campo ‘Tipo de Assunto’. Este guia apresenta o impacto desse parâmetro e orienta sobre o uso do campo.

## Configuração

Acesse o módulo Interno > Parâmetros > GED, selecione para visualizar os parâmetros do GED e ative a opção ‘Tipo assunto obrigatório na inclusão manual’.

![](/images/2024/07/1.png)

## Utilização

### Inclusão manual

Acesse o módulo e coleção onde a página ‘Documentos GED’ está localizada. Clique em ‘Novo’ para iniciar a inclusão de um novo documento.

![](/images/2024/07/2.png)

Quando o campo ‘Tipo de Assunto’ está vazio, o sistema valida corretamente e exibe a mensagem: ‘É necessário informar o Tipo de Assunto.’

![](/images/2024/07/2024-07-03_14h19_38.png)

![](/images/2024/07/2024-07-03_14h21_53.png)

O sistema não apresentou nenhuma mensagem de erro, isso indica que o registro foi salvo com sucesso no ‘Documentos GED’.

![](/images/2024/07/2024-07-03_14h23_06.png)

### Inclusão automática

Para inclusão automatica, mesmo com o parâmetro marcado, não houve alteração, segue:

No cadastro do ‘Modelos de Documentos’ , o documento deve ter o Filtro informado.

![](/images/2024/07/2024-07-22_11h08_12-1.png)

Em Administrativo > Processos > Processos > Funções > Registrar ações no processo.

![](/images/2024/07/2024-07-22_11h23_17-2.png)

Selecione no campo Trâmite, o trâmite que tenha o tipo de documento cadastrado, conforme cadastro anterior.

![](/images/2024/07/2024-07-22_11h56_07.png) ![](/images/2024/07/2024-07-22_11h55_08.png)

Para gerar a ação no processo conforme o filtro e trâmite, primeiro é necessário realizar o filtro desejado. Em seguida, selecione o processo apropriado e, clique no botão ‘Gerar para selecionados’.

![](/images/2024/07/2024-07-22_12h08_03.png)

Será apresentada a mensagem de Trâmite gerado, clique em OK e em seguida Fechar.

![](/images/2024/07/2024-07-22_12h15_00.png)

Voltando para tela de Processo, localize o requerente que realizou o trâmite.

![](/images/2024/07/2024-07-22_12h16_04.png)

Abra o cadastro do requerente, vá em Documentos GED

![](/images/2024/07/2024-07-22_12h20_18.png)

O campo Tipo de Assunto está desabilitado e não é obrigatório.

![](/images/2024/07/2024-07-22_12h22_42.png)

Editando registro, posteriormente Salvar e Fechar.

![](/images/2024/07/2024-07-22_12h24_10.png)

Salvou e fechou sem consistir o campo.

![](/images/2024/07/2024-07-22_12h27_34.png)

![](/images/2024/07/2024-07-22_12h29_49.png)
