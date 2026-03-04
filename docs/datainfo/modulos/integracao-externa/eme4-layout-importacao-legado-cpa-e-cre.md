---
title: EME4 – Layout – Importação legado Contas a pagar (CPA) e Contas
  a receber (CRE)
date: '2023-12-27'
description: No momento da virada para a produção, normalmente os clientes desejam
  importar algumas informações do antigo sistema, para o atual. Diante disso a EME4
  disponibiliza alguns layouts que permitem que essas informações sejam imputadas
  para o ERP.
categories:
- Integração Externa
tags:
- Importação Legado
slug: eme4-layout-importacao-legado-cpa-e-cre
featured_image: ''
---

No momento da virada para a produção, normalmente os clientes desejam importar algumas informações do antigo sistema, para o atual.
Diante disso a EME4 disponibiliza alguns layouts que permitem que essas informações sejam imputadas para o ERP.

# Modelo de Importação Contas a pagar (CPA)

Abaixo segue o modelo de importação de CPA, juntamente com a legenda indicando cada campo.
Lembrando que toda informação deve ser separada por PIPE “|”, e o que não houver de informação, deve ser deixada em branco.
**Importante:** Não usar como número de série as letras “C” e “V”.
O que irá diferenciar uma Conta a pagar (CPA) de uma Conta a receber (CRE) é o Tipo de Operação, que deve ser inicialmente configurada dentro do EME4. (Abaixo passo de como configurar o tipo de operação).

A imagem 1, trata basicamente do “cabeçalho” do documento
[![](/images/2023/12/LI1.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li1/#main)

Neste caso, ao final do layout, coloque a quantidade de PIPE final que não tem informação, e deixe eles em branco.
[![](/images/2023/12/LI2.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li2/#main)

A imagem 2, irá tratar dos demais assuntos pertinentes do título.
Conta Financeira/Centro de Custo/Parcela.

[![](/images/2023/12/LI3.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li3/#main)

[![](/images/2023/12/LI4.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li4/#main)

**Importante:** Cada linha é uma informação do layout, exemplo

* Documento
Conta Financeira
Centro de Custo
Parcela*

# Configurações

No EME4, serão necessárias algumas configurações, que irão determinar o tipo de operação.
Neste caso serão duas, uma de CPA e uma de CRE.

**Caminho:** *Integração Externa > Integração Padrão > Tipos de Operação, incluir (+)*

[![](/images/2023/12/LI5.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li5/#main)

* Selecione o Tipo de Movimentação*

[![](/images/2023/12/LI6.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li6/#main)

## Importação

**Caminho:** *Integração Externa > Integração Padrão > Importações
Informe o local onde o arquivo está salvo, e o Layout (que neste caso será Layout Padrão Importação M3), e Importar.*

[![](/images/2023/12/LI7.png)](https://docs.datainfo.inf.br/eme4-layout-importacao-legado-cpa-e-cre/li7/#main)
