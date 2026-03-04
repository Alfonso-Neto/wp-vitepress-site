---
title: EME4 – Integração externa – Não consistir estoque negativo na integração
  de venda varejo
date: '2023-10-26'
description: Objetivo Não consistir estoque negativo SOMENTE nas integrações de VENDA
  DO TOTALI.
categories:
- EME4
- EME4 Estoque
- Integração Externa
tags:
- Estoque negativo
- Varejo
slug: eme4-integracao-externa-nao-consistir-estoque-negativo-na-integracao-de-venda-varejo
featured_image: ''
---

# Objetivo

Não consistir estoque negativo SOMENTE nas integrações de VENDA DO TOTALI.

# Configuração

**Caminho:** Elementos Fundamentais > Estrutura Interna > Empresas > selecionar as opções “Consiste Faturamento Negativo” e “Não Permitir Estoque Negativo Transações Saldo”

![](/images/2023/10/2023-10-26_16h16_45-1.png)

**Caminho:** Elementos Fundamentais > Estrutura Interna > Almoxarifados > selecionar a opção “Não Consist. Estq. Neg. na Int. de Venda Varejo”

![](/images/2023/10/2023-10-26_16h42_29.png)

O parâmetro no cadastro do Almoxarifado é para **desconsiderar** os parâmetros de validação no cadastro das Empresas e fazer com que as vendas Movimentem o Estoque Negativo. Porém, a remoção da consistência deve ocorrer SOMENTE nas integrações de VENDA DO TOTALI.
