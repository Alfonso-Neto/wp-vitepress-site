---
title: EME4 – Remessas – Notas Fiscais Remessas Enviadas – Registrar
  Notas Remessa – Carregar Itens Produtos Estoque Inventário
date: '2019-12-06'
description: Ação para carregar itens de inventário disponível no padrão de documento
  de remessa de saída.
categories:
- EME4
- Remessas
tags:
- Inventário
slug: remessas-notas-fiscais-remessas-enviadas-registrar-notas-remessa-carregar-itens-produtos-estoque-inventario
featured_image: ''
---

Ação para **carregar itens de inventário** disponível no padrão de documento de remessa de saída.

# **Configuração**

## **Remessa Saída**

Elementos Fundamentais > Tipos de Documentos > Remessa/Retorno > Remessa Saída

Como o documento de inventário já fez a movimentação do estoque físico, ideal é que o documento de remessa de saída não possua integração de estoque marcado, caso esteja, será movimentado duas vezes no estoque.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario1.png)

Por se tratar de um documento de baixa estoque, comum é que o destinatário da NF seja a própria filial. Por este motivo, na aba Geral > Geral, o parâmetro Tipo de identificação a selecionar seja  *Identificação ou Filial.*

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario2.png)

O parâmetro Papel Produto Assunto, mais ideal é que seja [ ***Estoque*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario3.png)

Para evitar erro no momento de carregar os itens para a nota fiscal, o almoxarifado deve estar em branco.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario11.png)

# **Utilização**

## **Registrar Notas Remessa**

Remessas > Notas Fiscais Remessas Enviadas > Registrar Notas Remessa

Na aba [ ***Item Produto***], clicar em [***Ações***], [***Carregar Itens Produto Estoque Inventário*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario4.png)

Será aberto a opção para selecionar o documento de inventário.

[![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/inventario.png)](http://docs.eme4.inf.br/wp-content/uploads/2019/12/inventario.png)

Após carregar os itens para nota fiscal, será apresentado a mensagem. Indicando que, caso necessário faça ajuste de valores transportados.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario7.png)

**Itens Transportados na NF.**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario8.png)

**Itens do documento de inventário que originou a NF.**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/12/BaixaInventario9.png)
