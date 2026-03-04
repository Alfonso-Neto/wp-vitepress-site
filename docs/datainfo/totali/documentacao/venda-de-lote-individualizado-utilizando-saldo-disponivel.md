---
title: Totali PoS- Venda de Lote Individualizado Utilizando Saldo Disponível
date: '2022-07-28'
description: Totali PoS – Versão 15.1Ar42 e 15.1Br28 | Implementada a possibilidade
  de modificar o modo de venda de lote individualizado (DNA), fazendo a venda usando
  o saldo disponível. O comportamento padrão do Totali PoS realiza a operação de venda
  utilizando sempre 01 unidade, uma vez que o lote DNA é único. Exige que o banco
  … Ler mais
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Impressão Automática
- Lote DNA
- Lote Individualizado no PoS
slug: venda-de-lote-individualizado-utilizando-saldo-disponivel
featured_image: ''
---

**Totali PoS – Versão 15.1Ar42 e 15.1Br28** | Implementada a possibilidade de modificar o modo de venda de lote individualizado (DNA), fazendo a venda usando o saldo disponível. O comportamento padrão do Totali PoS realiza a operação de venda utilizando sempre 01 unidade, uma vez que o lote DNA é único.

Exige que o banco de dados esteja na versão 6.1 em diante.

# **Configuração**

## Commerce Web

Configurações > Parâmetros  > Parâmetros Gerais

Habilitar o parâmetro “VNDLOTEDNAPELOSALDO – Realizar a venda de Lote Individualizado (DNA) utilizando o saldo disponível no PoS?”.

Essa opção atende clientes que utilizam lotes que são únicos, porém precisam vender o saldo total ao invés de unidade. Exemplo: Venda de saldo de sobra de tecido ou produtos que são vendidos por peso.

#

![](/images/2022/07/Lote-dna-02.png)

## Totali Backoffice

Principal > Produtos > Lotes

A tela abaixo mostra o exemplo de um produto com dois lotes individualizados e saldos diferentes para demonstração do comportamento no momento da operação de venda nos dois cenários. Com parâmetro ativado e desativado.

![](/images/2022/07/Lote-Produto-01.png)

![](/images/2022/07/Lote-Produto-02.png)

#

# **Utilização**

## Totali PoS – Parâmetro Ativo no Commerce Web

Neste cenário, a operação de venda vai considerar sempre 01 unidade.

![](/images/2022/07/Venda-Produto-Lote-01.png)

Caso o operador insira mais de uma unidade, o Totali Pos retornará mensagem informativa sobre o a forma correta.

![](/images/2022/07/Venda-Produto-Lote-02.png)

## Totali PoS – Parâmetro Desativado no Commerce Web

Neste cenário, a operação de venda vai considerar o saldo do produto no momento da operação.

![](/images/2022/07/Venda-Produto-Lote-03.png)

![](/images/2021/09/LogoGesti.png) [2022079945](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022079945)
