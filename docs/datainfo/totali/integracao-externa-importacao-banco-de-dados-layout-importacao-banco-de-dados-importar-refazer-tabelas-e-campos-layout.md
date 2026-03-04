---
title: EME4 – Integração Externa – Importação Banco de Dados – Layout
  Importação Banco de dados – Importar/Refazer Tabelas e Campos Layout
date: '2019-03-18'
description: Geração do arquivo txt para importação de TIMUS.
categories:
- EME4
- Integração Externa
- Totali
tags:
- BancoDados
- Importações
- Timus
slug: integracao-externa-importacao-banco-de-dados-layout-importacao-banco-de-dados-importar-refazer-tabelas-e-campos-layout
featured_image: ''
---

Geração do **arquivo txt para importação de TIMUS**.

# **Configuração**

## **Arquivo de Importação**

Acessar a documentação no svn, pasta …\Layouts Integrações\Integração BD\.

Localizar a pasta do leiaute (exemplo: **Integração Padrão Varejo**).

Abrir o leiaute das timus em xls e salvar como txt (separado por tabulações). Fazer este procedimento para cada planilha.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/excel.png)

Remover as aspas duplas existentes das strings substituindo-as por “vazio”.

Substituir a tabulação (    ) pelo separador do arquivo pipe (|).

Salvar o arquivo com o nome da planilha origem (exemplo, **Integração Padrão Banco Dados Varejo – Redução Z.txt**).

| Caso necessário, após fazer todas as planilhas, unificá-las em um único arquivo.

# **Utilização**

## **Layout Importação Banco de dados**

Integração Externa > Importação Banco de Dados > Layout Importação Banco de dados

Criar novo leiaute.

Informar [ ***Descrição***], [***Situação***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ImportacaoBd1.png)

Clicar em [ ***Ações***], [***Importação Tabelas e Campos Layout*** ] para realizar a importação dos arquivos txts gerados acima, para posterior criação das tabelas físicas.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ImportacaoBd2.png)

Selecionar o arquivo de leiaute a ser importado e [ ***Importar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ImportacaoBd3.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ImportacaoBd4.png)

Para a criação das tabelas de timus no banco de dados deve-se clicar em [ ***Ações***], [***Refazer Tabelas e Campos Layout*** ].

| Ao refazer tabelas e campos leiaute, se já existirem registros nas timus, estes serão excluídos. Para **manutenção/adição de campos** é necessário criar um leiaute temporário para refazer as timus. A operação de importação de leiaute deve ser feita no leiaute temporário já existente.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ImportacaoBd5.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ImportacaoBd6.png)
