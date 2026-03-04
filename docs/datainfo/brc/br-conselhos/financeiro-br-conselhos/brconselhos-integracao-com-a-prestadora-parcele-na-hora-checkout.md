---
title: BRConselhos – Integração com a Prestadora “Parcele na Hora (Checkout)”
date: '2025-04-29'
description: Funcionalidade disponível a partir da versão 03.41.09.02
categories:
- BR Conselhos
- Financeiro
tags:
- 03.41.09.02
slug: brconselhos-integracao-com-a-prestadora-parcele-na-hora-checkout
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.41.09.02**

# Introdução

A integração com a prestadora “Parcele na Hora (Checkout)” tem como finalidade sincronizar os pagamentos realizados com cartão de crédito através de um link direto. Ao habilitar esta integração, o inscrito seleciona os débitos e clica na opção “Pagamento com Cartão de Crédito”, momento em que o sistema envia os dados para a API do “Parcele na Hora” e recebe as confirmações via Webhook.

# Configuração

## Configurações Iniciais

Acessar Interno > Parâmetros > Financeiro > Parâmetro do módulo Financeiro > Integração Cartão > Geral > Botão ‘Novo’.

Informar a prestadora ‘Parcele na Hora (Checkout)’, Tipo de Integração ‘WebService’ e os dados da loja: ClientID, Secret, Nome na Fatura e URL. 

No campo Locais, selecione os locais onde essa integração estará disponível. Selecione apenas os locais autorizados a utilizar a funcionalidade de pagamento com cartão.

![](/images/2025/04/2025-04-29_10h55_31-1.png)

Acessar Interno > Parâmetros > Financeiro > Parâmetro do módulo Financeiro > Integração Cartão > Tipo Lançamento > Botão ‘Novo’.

Informe o(s) tipo(s) de lançamento que poderão ser pagos por meio da prestadora do cartão.

![](/images/2025/04/2025-04-29_11h02_27.png)

## Outras configurações

Em Financeiro > Cadastros básicos > Formas liquidação, se necessário, cadastre uma nova forma de liquidação que será selecionada no Parâmetro do módulo Financeiro > Integração Cartão.

![](/images/2025/04/2025-04-15_15h08_21.png)

# Utilização

## Requerimento on-line

No requerimento, ao acessar o Parcelamento Online e avançar e concluir, será exibida a seguinte mensagem de redirecionamento “Em instantes, você será direcionado para a página de pagamento do nosso parceiro, Parcele na Hora. Clique em OK para prosseguir.”.

![](/images/2025/04/2025-04-29_14h31_43.png)

## Impressão anuidades

Na impressão de boletos, após selecionar o título, selecione a opção Pagamento via Cartão.

Em seguida, será exibida a seguinte mensagem de redirecionamento:

“Em instantes, você será direcionado para a página de pagamento do nosso parceiro, Parcele na Hora. Clique em OK para prosseguir.”

![](/images/2025/04/2025-04-15_14h46_53.png)

## Renegociação simplificada

Em Financeiro > Renegociação Simplificada, localize a pessoa utilizando os campos informados e clique em Avançar. Na etapa seguinte, clique em Concluir e, em seguida, será exibida a seguinte mensagem de redirecionamento “Em instantes, você será direcionado para a página de pagamento do nosso parceiro, Parcele na Hora. Clique em OK para prosseguir.”.

![](/images/2025/04/2025-04-29_14h14_28.png)

# Validações adicionais

Se tipo de débito for anuidade ano corrente e houver cota única e parcelas em aberto: permitir apenas cota única.

Crítica exibida: “Somente a cota única pode ser paga com cartão de crédito.” (parametrizável)

## Pagamentos

Por se tratar do produto ‘CheckOut’ do Parcele na Hora, os pagamentos são feitos na tela da própria operadora. Ou seja, ao clicar na opção de pagamento com cartão, o BRC irá redirecionar para a tela de pagamentos da Parcele na Hora.

Neste processo, talvez seja necessário ajustar a configuração do navegador para autorizar os *‘popups’*.

**![](/images/2025/04/Importante-1.png)**A API do Checkout Parcele na Hora pode não retornar a confirmação do pagamento de forma imediata. Sendo assim, o débito permanecerá em aberto no sistema BRC até que o pagamento seja efetivamente aprovado.

Enquanto isso, o registro da transação poderá ser visualizado nas seguintes telas:

- Financeiro > Transações Cartão

![](/images/2025/04/2025-04-15_15h45_46.png)

- Interno > Integração auditoria

![](/images/2025/04/2025-04-15_15h50_11.png)

Esse registro estará sempre disponível em ambas as opções.

# Considerações Finais

Essa integração proporciona maior agilidade no pagamento por parte dos inscritos, utilizando uma interface já validada e funcional da prestadora “Parcele na Hora”.
