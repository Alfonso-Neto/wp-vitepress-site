---
title: EME4 – Financeiro – Análise de Crédito (Cartão)
date: '2023-12-28'
description: Esta parametrização serve para quando a venda for realizada com pagamento
  em cartão de crédito, que não consuma o limite de crédito do cliente.
categories:
- EME4 Financeiro
tags:
- Cartão de Crédito
slug: eme4-financeiro-analise-de-credito-cartao
featured_image: ''
---

Esta parametrização serve para quando a venda for realizada com pagamento em cartão de crédito, que não consuma o limite de crédito do cliente.

# Configurações

O primeiro passo é configurar a Condição de Parcelamento.

**Caminho:** *Elementos Fundamentais > Configurações Gerais > Registrar Condições Parcelamentos***Aba:** *Geral, marque o parâmetro de **À Vista.***

[![](/images/2023/12/Parc1.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc1/#main)

# Limite de Crédito

Como a validação deste será sobre o limite de crédito que não deverá ser consumido se o pagamento for via cartão de crédito, o cliente precisa ter um limite de crédito registrado.

**Caminho:** *Elementos Fundamentais > Relacionamentos > Pessoas Jurídicas***Aba:** *Papel Relacionamento > Dados Crédito, informe um limite de crédito para este.*

[![](/images/2023/12/Parc2.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc2/#main)

# Utilização

## Pedido de Venda

Quando gero o pedido de venda, ele gera a mensagem de limite de crédito atingido.

[![](/images/2023/12/Parc3.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc3/#main) [![](/images/2023/12/Parc4.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc4/#main) ![](/images/2023/12/Parc5-1.png)

Carrego o Pedido de Venda na Nota fiscal eletrônica (Nfe), como o pagamento é em cartão à vista, ele não bloqueia o pedido, pois, o mesmo será quitado.

[![](/images/2023/12/Parc6.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc6/#main)

Se consultarmos o cadastro do cliente, o mesmo já estará com o valor de crédito consumido.

![](/images/2023/12/Parc7-1.png)

# Configurações: Recebimentos Diversos

Para liberar o crédito do cliente, é necessário gerar um Recebimento em Operações Bancárias.

**Caminho:** *Elementos Fundamentais > Tipos de Documentos > Operações Tesouraria > Recebimentos Diversos, registre um tipo de documento de recebimento.***Aba:** *Partes Documento > Liquidação > Cartão CRE*

[![](/images/2023/12/Parc8.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc8/#main)

Registro um recebimento

**Caminho:** *Financeiro> Tesouraria > Registrar Recebimentos Diversos, incluir (+)
Selecione o título a ser quitado.*

[![](/images/2023/12/Parc9.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc9/#main)

**Aba:** *Liquidação > Cartão CRE, selecione o cartão e confirme*

[![](/images/2023/12/Parc10.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc10/#main) [![](/images/2023/12/Parc11.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc11/#main) ![](/images/2023/12/Parc12-1.png)

# Cartão Recebimento

Como foi realizado um recebimento via cartão de crédito, o valor a ser recebido não será mais do cliente, e sim da operadora do cartão, para que eu possa consultar estes saldos.

**Caminho:** *Financeiro > Receitas > Consultar Cartões Recebimento*

[![](/images/2023/12/Parc13.png)](https://docs.datainfo.inf.br/eme4-financeiro-analise-de-credito-cartao/parc13/#main)

Uma observação importante, quando o parcelamento for no boleto, e o limite de crédito estiver atingido, o pedido será bloqueado.
