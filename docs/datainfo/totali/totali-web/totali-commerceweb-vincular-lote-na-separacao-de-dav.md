---
title: Totali Commerce Web – Vincular Lote na Separação de DAV
date: '2022-09-06'
description: Esse processo é indicado para os casos de integração de sistemas de terceiros,
  onde empresas que utilizam produtos com lote simples ou lote DNA e os itens da pré-venda
  não possuem o número do lote vinculado. Esse vínculo é feito no momento da separação
  dos produtos. Também é possível fazer a separação dos itens nos … Ler mais
categories:
- Totali
- Totali Commerce Web
tags:
- Separação de Itens com Lotes
- Vincular Lotes
- Vincular Lotes DNA
slug: totali-commerceweb-vincular-lote-na-separacao-de-dav
featured_image: ''
---

Esse processo é indicado para os casos de integração de sistemas de terceiros, onde empresas que utilizam produtos com lote simples ou lote DNA e os itens da pré-venda não possuem o número do lote vinculado. Esse vínculo é feito no momento da separação dos produtos.

Também é possível fazer a separação dos itens nos casos em que o número do lote já vem informado, realizando a ativação de um parâmetro extra para que seja exibido o botão “Seleciona” na tela de separação. Ambas as situações serão tratadas nesse documento.

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais

Ativar o parâmetro **[‘USALOTESEPARACAO’ – Usa lote na separação? Deve ser informado lote para cada produto separado.**] para que o processo de separação dos itens possa ser finalizado e seja possível emitir a nota.

![](/images/2022/09/Parametro-Usa-Lote.png)

Desativar o parâmetro **[‘ESCONDE_SELECIONA‘ – Esconder botão “Seleciona” na tela de separação do Commerce Web?**] para permitir informar o  número do lote e quantidade a ser separada.

![](/images/2022/09/Parametro-Esconde-Seleciona.png)

#

# **Utilização I**

## Totali Commerce Web

Separação> Separação de Mercadorias

Com o parâmetro ativo, será exibido o botão [Editar Lotes] para permitir selecionar o número do lote e a quantidade a ser separada. Há duas maneiras:

- **OPÇÃO 01**: Informe a referência do produto para fazer a separação e posteriormente faça o vínculo com o lote através do botão [Editar Lotes]

![](/images/2022/09/CW_Separacao-de-Mercadorias-03.png)

- Clique no botão [Editar Lotes] para fazer a busca dos lotes disponíveis:

![](/images/2022/09/Separa-item-01.02-1.png)

- Clique na lupa para abrir a janela com a lista de lotes e quantidades:

![](/images/2022/09/Separa-item-01.03.png)

- Selecione um lote e confirme clicando no botão [Selecionar] à esquerda da referência:

![](/images/2022/09/Separa-item-01.04-1.png)

- Informe a quantidade de itens a ser separada e clique em [Adicionar]:

![](/images/2022/09/Separa-item-01.05.png)

- Clique em [Confirmar] para vincular o lote ao produto e repita o processo para os demais itens do DAV e por fim, clique em [Confirmar] para finalizar a separação dos itens:

![](/images/2022/09/Separa-item-01.06.png)

- **OPÇÃO 02**: Para os casos de lotes DNA que possuem quantidade única, informe diretamente o número do lote a ser vinculado no campo [Busca por Referência/Lote] e pressione a tecla [Enter]. Clique em [Confirmar] para finalizar a separação. Caso não possua o número de lote, proceda como na opção 01, fazendo a separação através da referência do produto e depois faça o vínculo com o lote DNA.

![](/images/2022/09/Separa-item-lote-dna.png)

# **Utilização II**

## Totali Commerce Web

Separação> Separação de Mercadorias

Caso o número do lote já esteja vinculado ao item e seja necessário somente fazer o processo de separação, ative o parâmetro **[‘ESCONDE_SELECIONA‘ – Esconder botão “Seleciona” na tela de separação do Commerce Web?**] no Commerce Web para permitir marcar os itens a serem separados.

Marque os itens a serem separados através do botão [Marcar/Desmacar Tudo] e clique em [Confirmar] para finalizar o processo de separação.

![](/images/2021/03/CW_Separacao-de-Mercadorias-01.png)

![](/images/2021/09/LogoGesti.png) [2022083045](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022083045)
