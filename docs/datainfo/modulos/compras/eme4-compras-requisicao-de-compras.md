---
title: EME4 – Compras – Requisição de Compras
date: '2023-12-26'
description: A requisição de compra é a solicitação que inicia um processo para comprar
  ou adquirir itens necessários, como bens ou serviços. Esse processo é um conjunto
  de etapas pelas quais uma empresa passa para iniciar uma aquisição.
categories:
- EME4 Compras
tags:
- Requisição de Compras
slug: eme4-compras-requisicao-de-compras
featured_image: ''
---

A requisição de compra **é a solicitação que inicia um processo para comprar ou adquirir itens necessários, como bens ou serviços**. Esse processo é um conjunto de etapas pelas quais uma empresa passa para iniciar uma aquisição.

# Configurações

**Caminho:** *Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa
Compras > Compras***Aba:** *Geral*

[![](/images/2023/12/Req.Comp1_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp1/#main)

É possível solicitar, em Parâmetros Empresas, que as requisições necessitem de liberação para seguir com o processo de compras.

**Caminho:** *Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa*
**ABA:** *Compras > Compras > Requisição/Solicitação Compra, o parâmetro para esta exigência “Exige Liberação para Requisição de Compra”*

[![](/images/2023/12/Req.Comp2_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp2/#main)

Para que a informação de Fornecedor traga de forma padrão.
**Caminho:** *Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais*
**ABA:** *Compras > Documentos Compras*

[![](/images/2023/12/Req.Comp3_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp3/#main)

# Processo de Requisição de Compra

Requisição de compra: O solicitante irá registrar uma requisição de compra, com os itens de sua necessidade.

**Caminho:** *Compras > Requisições de Compras > Requisitar Compras*

[![](/images/2023/12/Req.Comp4_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp4/#main)

Acesse o caso de uso de Requisitar Compras, e incluir (+).

[![](/images/2023/12/Req.Comp5_-1.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp5-2/#main)

Na tela em que abrir, selecione a filial que necessita do item a ser comprado, observação, se for o caso, e quem foi o colaborador requisitante.
Posteriormente vamos incluir (+) o item.

Informe a quantidade a ser comprada, valor sugerido é opcional, pois, nem sempre o solicitante terá acesso a esta informação. Conta Financeira e Centro de Custo são obrigatórios.

[![](/images/2023/12/Req.Comp6_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp6/#main)

**ABA:** *Outros*, é para deixar registrado se esta compra, está sendo realizada para atender a um pedido de cliente especifico, não há necessidade de preenchimento.

[![](/images/2023/12/Req.Comp7_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp7/#main)

**ABA:** *Saldos*, um demonstrativo de todos os passos do processo.
Quando seguirmos o processo voltaremos à esta tela para verificação.
[![](/images/2023/12/Req.Comp8_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp8/#main)

**ABA:** *Descrição auxiliar*, caso tenha alguma informação especifica deste.

[![](/images/2023/12/Req.Comp9_.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp9/#main)

**ABA:** *Fornecedores Sugeridos*, registrar os fornecedores que normalmente este item é comprado, para que se mantenha um padrão de qualidade do produto acabado.
Incluir (+), é possível incluir mais de um fornecedor nesta opção, incluindo por ordem de “aprovação” de compra.
[![](/images/2023/12/Req.Comp10.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp10/#main)

Há um parâmetro que permite que seja registrado mais de um fornecedor para cada Requisição.
Se manter este parâmetro selecionado, ao gerar a Ordem de Compra ele não vai permitir que seja realizado o filtro pelo fornecedor.
Com este filtro desmarcado, é possível realizar a pesquisa filtrando, e automaticamente gerar a Ordem de compra (OC) através do caso de uso, diretamente para o fornecedor.
[![](/images/2023/12/Req.Comp11.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp11/#main)

[![](/images/2023/12/Req.Comp12.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp12/#main)

Se deixarmos o parâmetro marcado, ele permite selecionar mais de um fornecedor, porém ao gerar a OC direto dentro da Requisição, ele não trará a informação.
Se mantermos o parâmetro desmarcado, ao Gerar a Ordem de Compra, se filtrarmos pelo Fornecedor sugerido, ele trará somente o fornecedor que sugerimos na solicitação.

# Solicitação de Serviços

É possível parametrizar para que as Solicitações de Serviços também necessitem de liberação, acesse o caminho abaixo.
**Caminho:** *Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Compras > Compras***Aba:** *Requisição/Solicitação de Compra > Exige Liberação para Solicitação de Serviço*

[![](/images/2023/12/Req.Comp13.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp13/#main)

**Caminho:** *Compras > Solicitações de Serviços > Solicitar Serviços, incluir (+)*

[![](/images/2023/12/Req.Comp14.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp14/#main)

[![](/images/2023/12/Req.Comp15.png)](https://docs.datainfo.inf.br/eme4-compras-requisicao-de-compras/req-comp15/#main)

Os demais passos seguem normalmente o de Cotação de Compra e Ordem de Compra, que serão realizados pelo setor de compras.
