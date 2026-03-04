---
title: BRConselhos – Importação de Histórico de Eleições e Geração de Multas Eleitorais
date: '2025-10-13'
description: 'Descrição A funcionalidade de importação de histórico de eleições, permite
  importar uma planilha com os registros de votos dos inscritos em uma eleição. Parâmetros
  Para realizar a importação, se faz necessário o cadastro da eleição corresponde
  no sistema em Cadastro > Eleições: Passo a passo Detalhes do Arquivo de Importação
  Para realizar a importação dos … Ler mais'
categories:
- BRC
- BRC Cadastros
- Sem categoria
tags:
- cadastro
- Eleições
- Multa Eleitoral
slug: brconselhos-importacao-de-historico-de-eleicoes
featured_image: ''
---

## **Descrição**

A funcionalidade de importação de histórico de eleições, permite importar uma planilha com os registros de votos dos inscritos em uma eleição.

## **Parâmetros**

Para realizar a importação, se faz necessário o cadastro da eleição corresponde no sistema em Cadastro > Eleições:

![](/images/2025/10/2025-10-10_18h22_20.png)

## **Passo a passo**

### **Detalhes do Arquivo de Importação**

Para realizar a importação dos dados de eleições no BR Conselhos, deve se exportar ou montar um arquivo no formato .CSV no formato da imagem a seguir:

![](/images/2025/10/2025-10-10_18h31_11.png)

As informações de TipoVoto e Justificativa são adicionadas nas observações do voto.

### **Importando o Arquivo**

Realize a importação do arquivo em Cadastro > Importação de Dados ou Importação do Histórico de Eleições:

![](/images/2025/10/2025-10-10_18h53_59-1.png)

Depois de salvar a importação, o sistema gera o agendamento (Importação de Histórico de Eleição) automaticamente para processar a importação. Qualquer erro durante o processo de importação são gravados no agendamento Importação de Histórico de Eleição em Interno > Agendamentos.

Ao finalizar a importação, os dados do voto são importados no opção Histórico de eleições no cadastro.

![](/images/2025/10/2025-10-13_09h34_59.png)

### **Reincidência Eleitoral**

Caso o inscrito seja reincidente eleitoral, ou seja, não vota por duas ou mais eleições seguidas, a importação marca a Reincidente Eleitoral no Histórico da eleição, o que na prática pode ser utilizado para aplicar filtros na geração de multa específicas para reincidentes.

Na importação do arquivo de eleição, logo na sequencia da execução do agendamento **Importação de Histórico de Eleição** em Interno > Agendamentos, o sistema executa o agendamento **Marcar Reincidentes Eleitorais **, esse agendamento resulta na marcação** Reincidente Eleitoral** no Histórico da eleição:

![](/images/2025/10/2025-10-13_10h21_37.png)

### **Geração de Multas Eleitorais**

Dessa forma podem ser gerados multas eleitorais ou ainda multas especificas para reincidentes, utilizando os filtros de multa eleitoral em Financeiro > Geração de Títulos:

![](/images/2025/10/2025-10-13_10h31_07.png)

## **Informação Adicional**

* Obs.: Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
