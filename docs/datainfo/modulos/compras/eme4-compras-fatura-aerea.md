---
title: EME4 – Compras – Fatura Aérea
date: '2023-12-26'
description: Fatura Aérea é o documento de natureza contratual da operação de compra
  e venda.
categories:
- EME4 Compras
tags:
- Fatura Aérea
slug: eme4-compras-fatura-aerea
featured_image: ''
---

Fatura Aérea é o documento de natureza contratual da operação de compra e venda.

# Configurações

Por se tratar de uma Fatura, a mesma não tem necessidade de ter algumas parametrizações contábeis.
Abaixo segue as configurações que realizamos e o teste efetivado.

**Caminho:** *Elementos Fundamentais > Tipos de Documentos > Compras > Ordens Compra***Partes Documento** *Criamos um tipo de documento novo, somente para registro de Faturas Aéreas, sem algumas integrações, por favor, avalie o impacto junto a controladoria interna.*

[![](/images/2023/12/FA1.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa1/#main)

[![](/images/2023/12/FA2.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa2/#main)

Crie também um documento de Nota Fiscal para lançamento da Fatura.

**Caminho:** *Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais***Partes Documento,** *criamos um modelo de documento especifico para a Fatura***Aba:** *Item Serviço > Geral Atributos, mantivemos selecionado o parâmetro de Permite Rateio Centro de Custo*

[![](/images/2023/12/FA3.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa3/#main)

[![](/images/2023/12/FA4.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa4/#main)

## Registro da Rotina

Registramos uma Ordem de compra (OC), a mesma passou por todo o processo de liberação de ordem.

**Caminho:** *Compras > Ordens de Compra > Registrar Ordem de Compra
[![](/images/2023/12/FA5.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa5/#main)*

[![](/images/2023/12/FA6.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa6/#main)

**Caminho:** *Compras > Notas Fiscais > Registrar Notas Fiscais de Compra, em Ações > Carregar Itens Ordem Compra*

[![](/images/2023/12/FA7-2.png)](https://docs.datainfo.inf.br/eme4-compras-fatura-aerea/fa7-3/#main)
