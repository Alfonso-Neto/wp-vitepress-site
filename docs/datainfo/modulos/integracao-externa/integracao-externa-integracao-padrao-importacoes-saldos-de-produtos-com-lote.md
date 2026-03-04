---
title: Integração Externa – Integração Padrão – Importações – Saldos
  de Produtos com Lote
date: '2021-02-16'
description: EME4 – Versão 05.06.00 | Leiaute de importação de saldos de produtos
  com informações opcionais de código do lote, data de fabricação e data de validade.
categories:
- Integração Externa
tags:
- Importações
- Integrações
- Lotes
- Produtos
slug: integracao-externa-integracao-padrao-importacoes-saldos-de-produtos-com-lote
featured_image: ''
---

**EME4 – Versão 05.06.00**| Leiaute de **importação de saldos de produtos** com informações opcionais de código do lote, data de fabricação e data de validade.

# **Utilização**

## **Importações**

Integração Externa > Integração Padrão > Importações

| O processo de importação, incluindo a formatação do arquivo **INVPROD.txt**, deve seguir as regras constantes em [Produção – Controle por Número de Série](https://docs.eme4.inf.br/producao-controle-por-numero-de-serie).

Clicar em [ ***Ações***], [***Executar Importações*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/Importacoes_2.png)

O leiaute padrão de importação (INVPROD.txt) com lote possui as seguintes informações:

Código_Movimentação
Código_Filial
Código_Produto
Quantidade_Estoque
Preço_Custo
Data_Entrada
Código_Almoxarifado
Número_Série
Código_Lote
Data_Fabricação_Lote
Data_Validade_Lote 

Ex.: |111|1|733.100.470.205|5|5,25|01012021|001|ALX-100001;ALX-100002;ALX-100003|001|01012021|01022021

Ao [ ***Exe**cutar Importações***], o sistema grava um** documento de inventário de entrada** com os produtos.

Em relação aos campos de lote – Código_Lote, Data_Fabricação_Lote e Data_Validade_Lote – se o produto tiver **controle de lote configurado na família produto**, o sistema verificará se o lote informado no arquivo de importação existe e, caso não exista, incluirá o lote e as informações de fabricação e validade. O item produto estoque também será atualizado. Desta forma, será possível efetuar um registro de inventário de entradas por lote de validade.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/02/Importacoes_1.png)

| Antes de [ ***Executar Importações***] deve-se acessar** Integração Externa > Integração Padrão > Configuração Integração Externa** e informar os locais de origem e destino dos arquivos de importação.

![](/images/2021/03/Logo_Gest_2.png) 2021022641
