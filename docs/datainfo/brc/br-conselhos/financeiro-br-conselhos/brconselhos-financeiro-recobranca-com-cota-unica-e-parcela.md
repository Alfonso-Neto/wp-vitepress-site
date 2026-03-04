---
title: BRConselhos – Financeiro – Recobrança com Cota Única e Parcela.
date: '2024-08-01'
description: Funcionalidade disponível a partir da versão 03.40.00. Introdução Este
  manual orienta como criar renegociações com opções de pagamento em cota única ou
  parcelado, através da rotina de cobranças. Utilizamos um plano de pagamento parametrizado
  para garantir o funcionamento eficiente tanto nas renegociações simplificadas quanto
  nas cobranças parceladas.
categories:
- BR Conselhos
- BRC
- Financeiro
tags:
- '03.40'
slug: brconselhos-financeiro-recobranca-com-cota-unica-e-parcela
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.40.00.**

## Introdução

Este manual orienta como criar renegociações com opções de pagamento em cota única ou parcelado, através da rotina de cobranças. Utilizamos um plano de pagamento parametrizado para garantir o funcionamento eficiente tanto nas renegociações simplificadas quanto nas cobranças parceladas.

## Configuração e Utilização

Atenção: Em Financeiro > Planos de Pagamento, há o campo “Tipo de Plano” com as seguintes opções:
• Plano Padrão

• Plano Renegociação Cobrança: deve ser selecionado para usar na Cobrança.

###

### Condição de Recebimento:

A mensagem que aparece no boleto está relacionada ao plano de pagamento.![](/images/2024/08/41.png)

Ao configurar um plano de pagamento é necessário escolher uma condição para usar uma mensagem ja configurada ou editar a mesma.![](/images/2024/08/Recobra_1.png)

Vá em Financeiro>Condição de Recebimento e selecione a condição de recebimento que foi colocada no plano de pagamento.

![](/images/2024/08/Recobra_2.png)

Configure as intruções que serão passadas no boleto, sendo possivel editar ou adicionar novas instruções.

###

### Renegociação apenas com parcelas

**Pré-condição**

Em Financeiro > Planos de pagamento, informe a quantidade de parcelas no Plano de Pagamento, que posteriormente será vinculado ao Tipo de Contato.

![](/images/2024/08/2024-08-01_10h16_39.png)

Acesse o módulo Financeiro > Cadastros básicos > Tipos de contato. Selecione um contato já cadastrado ou crie um novo com o plano de pagamento cadastrado anteriormente..

![](/images/2024/08/41.png)

No cadastro dos Tipos de Contato, há o campo “Tipo de Emissão de Boleto(s)” com as seguintes opções:
• Emitir boleto apenas da 1ª parcela: gera o boleto apenas da 1ª parcela.

• Emitir boleto de todas as parcelas: gera boletos para todas as parcelas cadastradas no plano de pagamento, inclusive da cota única.

![](/images/2024/08/41-1.png)

Gerar contato na cobrança do módulo Financeiro.

![](/images/2024/08/2024-08-01_10h20_53-1.png)

![](/images/2024/08/2024-08-01_10h26_21-1.png)

Boletos gerados.

Parcelamento

1ª parcela

![](/images/2024/08/2024-08-01_10h29_11.png)

2ª parcela

![](/images/2024/08/2024-08-01_10h30_24-1.png)

### Renegociação com cota única e parcelas

Condição de Recebimento: Para casos de parcela com cota unica é necessário um passo extra, a cota única puxará as instruções diretamente da condição da cota única![](/images/2024/08/2025-09-17_15h24_21.png)

Enquanto as parcelas vão seguir as intruções diretamente da página:![](/images/2024/08/2025-09-17_15h25_40.png)

**Pré-condição**

Em Financeiro > Planos de Pagamento, selecione a opção informe a quantidade de parcelas no Plano de Pagamento e marque o checkbox ‘Gerar Cota Única’. Posteriormente, o Plano de Pagamento será vinculado ao Tipo de Contato.

![](/images/2024/08/14-3.png)

Financeiro > Cadastros básicos > Tipos de contato > Selecionar um contato já cadastrado ou criar um novo com o plano de pagamento cadastrado anteriormente.

![](/images/2024/07/10.png)

Gerar contato na cobrança do módulo Financeiro.

![](/images/2024/08/15-1.png)

![](/images/2024/08/16-1.png)

Boletos gerado.

Cota única.

![](/images/2024/07/17.png)

Parcelamento.

1ª parcela.

![](/images/2024/07/18.png)

2ª parcela.

![](/images/2024/07/19.png)

### Cobrança gerando título de Atualização

**Pré-condição**

Financeiro > Cadastros básicos > Tipos de contato > Selecionar um contato já cadastrado ou criar um novo.

![](/images/2024/07/20.png)

Gerar contato na cobrança do módulo Financeiro.

![](/images/2024/08/21-1.png)

![](/images/2024/08/22-1.png)

Boleto gerado.

![](/images/2024/07/23.png)

### Gerar contato para todos (Agendamento)

![](/images/2024/08/24-1.png)

O Serviço de agendamento “Geração de Contatos” deve estar Concluído.

![](/images/2024/08/26-1.png)

Na posição financeira é possível consultar os títulos de gerado (Cota única e parcelas).

![](/images/2024/08/27-1.png)

### Pagamento da cobrança com cota única

**Recebimento da cota única**

![](/images/2024/08/28-1.png)

![](/images/2024/07/29.png)

O sistema cancela as parcelas em caso de pagamento da cota única.

![](/images/2024/08/30-1.png)

**Recebimento da parcela**

![](/images/2024/08/31-1.png)

![](/images/2024/07/32.png)

O sistema cancela as parcelas em caso de pagamento da cota única.

![](/images/2024/08/33-1.png)

### Cancelamento das parcelas ou cota única após o vencimento

Interno > Parâmetros > Financeiro

Com o parâmetro do módulo Financeiro ‘Cancelar parcelas após vencimento da cota única’ marcado, o sistema mantém a cota única e cancela as parcelas vencidas. Com o parâmetro desmarcado, o sistema mantém as parcelas e cancela a cota única vencida.

![](/images/2024/08/34-2.png)

Interno > Agendamentos > o serviço ‘Cancelar títulos vencidos’ deve estar cadastrado.

Para consistir o serviço de agendamento a cota única/parcela deve estar vencida há 4 dias (*Cancelar títulos vencidos: Cancela os títulos vencidos quando houver cota única, quando estiverem vencidos há pelo menos **4 dias**.  Parâmetro ManterCotaUnicaVencida marcado o sistema busca as parcelas para cancelar, apenas quando TODAS as parcelas já estiverem vencidas. Parâmetro ManterCotaUnicaVencida desmarcado o sistema busca a cota única para cancelar caso esteja vencida.*).

![](/images/2024/08/35-1.png)

Agendamento concluído.

![](/images/2024/08/36-1.png)

Como o parâmetro está desmarcado, então, o sistema cancela a cota única vencida.

![](/images/2024/08/37-1.png)

Com o parâmetro do módulo Financeiro, “Cancelar parcelas após vencimento da cota única” habilitado.

![](/images/2024/08/39-1.png)

![](/images/2024/08/40-1.png)
