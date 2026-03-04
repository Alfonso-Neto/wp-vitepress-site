---
title: Produção – Produção – Registrar Ordem Produção – Importar
  Arquivo Ficha Técnica
date: '2021-10-25'
description: EME4 – Versão 05.10.00 | Ordem de Produção com importação da ficha
  técnica da composição do item do produto.
categories:
- EME4
- Produção
tags:
- Composições
- FichaTécnica
- OrdensProdução
slug: producao-producao-registrar-ordem-producao-importar-arquivo-ficha-tecnica
featured_image: ''
---

**EME4 – Versão 05.10.00**| Ordem de Produção com **importação da ficha técnica** da composição do item do produto.

# **Configuração**

## **Manter Produtos Produzidos**

Produção > Manutenção Produtos/Serviços/Composição > Manter Produtos Produzidos

![](/images/2021/10/OP_ImportarFichaTecnica-1.png)

## **Manter Composição Produzido**

Produção > Manutenção Produtos/Serviços/Composição > Manter Composição Produzido

![](/images/2021/10/OP_ImportarFichaTecnica-5.png)

## **Leiaute do Arquivo de Ficha Técnica**

![](/images/2021/10/OP_ImportarFichaTecnica-8a.png)

Exemplo de arquivo .csv (separado por vírgulas):

![](/images/2021/10/OP_ImportarFichaTecnica-4a.png)

| Ao informar [ ***Tipo Custo***] =**5**, o sistema buscará o valor unitário do arquivo, do contrário buscará o padrão do sistema.

| O valor em [ ***Fixa Proporcional*** ] não é utilizado nesse processo, mantendo-se apenas como padrão de documentação.

# **Utilização**

## **Registrar Ordem Produção**

Produção > Produção > Registrar Ordem Produção

Criar/editar a ordem de produção.

![](/images/2021/10/OP_ImportarFichaTecnica-6.png)

Na aba [ ***Item Produto***], clicar em [***Ações***], [***Importar Arquivo Ficha Técnica*** ].

![](/images/2021/10/OP_ImportarFichaTecnica-7.png)

Selecionar [ ***Arquivo***], marcar [***Somente Incluir***] ou [***Incluir e Alterar***] e [***Importar*** ].

| A opção [ ***Somente Incluir***] inclui os itens, independentes se estes já existem na composição ou não. Por sua vez, [***Incluir e Alterar*** ] inclui os itens que não existem na composição e altera os já existentes.

![](/images/2021/10/OP_ImportarFichaTecnica-2.png)

Os itens da ficha técnica/composição serão importados para a Ordem de Produção.

![](/images/2021/10/OP_ImportarFichaTecnica-3.png)

| Os itens de produto importados devem possuir, obrigatoriamente, **papel produto produzido **. Do contrário, ao clicar em [***Importar*** ] uma mensagem de aviso será mostrada e a importação não será realizada.

![](/images/2021/09/LogoGesti.png) 2021091861
