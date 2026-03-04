---
title: Totali Commerce Web – Integração de Vendas com Mercos
date: '2021-05-04'
description: Totali Commerce Web – Versão 6.1 | Integração de vendas com Mercos
  (sistema que possibilita a realização de Pedido de Venda externo, ou seja, de vendedores
  no cliente ou, ainda, na própria loja através de mobile/website.
categories:
- Totali Commerce Web
tags:
- Mercos
slug: totali-commerce-web-integracao-de-venda-com-mercos
featured_image: ''
---

**Totali Commerce Web – Versão 6.1 |**Integração de vendas com** Mercos** (sistema que possibilita a realização de Pedido de Venda externo, ou seja, de vendedores no cliente ou, ainda, na própria loja através de mobile/website.

# **Configuração**

## **Totali Commerce Web – Parâmetros Gerais**

Configurações > Parâmetros > Parâmetros Gerais

Alterar o parâmetro TABELA_CATEGORIA_INT – Código da Tabela de Classes (1, 2, 3, 4) para envio como categoria na integração “Mercos e etc.”

Informar o código interno da classe de produtos a ser enviado para o Mercos (1, 2, 3 ou 4).

O parâmetro criado com valor padrão será 1 na migração de dados.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Codigo-da-TabelaClasseProduto.png)

Alterar o parâmetro TABELA_SEGMENTO_INT – Código da Tabela de Categoria(1, 2, 3) para envio como segmento na integração “Mercos e etc.”.

Informar o código interno da categoria do parceiro (1, 2 ou 3).

O parâmetro criado com valor padrão será 1 na migração de dados.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/codigoCategoriaCliente.png)

Caso deseja processar as alterações de clientes vindas da Mercos ou de outras integrações realizadas pela nossa API, marcar o parâmetro [ ***Realiza Edição de Cadastro através da integração via API?*** ]

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/edicao_cadastro.png)

**MIDDLEWAREREST_HOST**: IP do servidor do Middleware Matriz para comunicação no padrão REST Full.

O valor inicial do parâmetro será o configurado no momento da migração (**Commerce Web > Configurações > Totall Commerce WEB**).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/middleware_commerceweb.png)

**MIDDLEWAREREST_PORT**: porta do servidor do Middleware Matriz para comunicação no padrão REST Full.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Middleware_rest.png)

Cadastrar o parâmetro **NUM_CHR_PREF_CT_ECOM** (número de caracteres de prefixo da categoria de cliente para E-Commerce).

Deve ser utilizado quando a categoria do cliente possui uma codificação na frente, na qual não deve ser enviada (exemplo: 10.01 – Construtora – neste caso o prefixo deve ser 8 para que o sistema envie apenas “Construtora”).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/prefixoCategoria.png)

Cadastrar o parâmetro **NUM_CHR_PREF_CL_ECOM** (número de caracteres de prefixo da classe de produto para E-Commerce).

Deve ser utilizado quando a categoria de produtos possui uma codificação na frente, na qual não deve ser enviada. (exemplo: 13.04 – Eletrônicos – neste caso o prefixo deve ser 8 para que o sistema envie apenas “Eletrônicos”).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/prefixoClasse.png)

## **Totali Config – Múltiplos Estoques**

Produto > Múltiplos Estoques

Selecionar [ ***Múltiplos Estoques***] que será enviado para o Mercos e marcar  [***Exportar para Web*** ] (podendo-se marcar mais de um registro).

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/ESToqueweb.png)

## **Totali Config –Filial**

Outros > Filial

Na aba [ ***Identificação***], marcar [***Exportar para Web*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/filial_exporta_web.png)

## **Totali Backoffice – Produtos**

Principal > Produtos > Cadastro

No produto, aba [ ***Grade***], marcar [***Envia para E-commerce*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/cadProdutoComerce.png)

## **Middleware Matriz**

Na aba [ ***WebService Server***] informar [***Porta 2º WS*** ].

| A porta deve ser utilizada por novo servidor com métodos que seguem as **melhores práticas do REST**.

Os dados de acesso serão configurados através dos parâmetros [ ***MIDDLEWAREREST_HOST***] e [***MIDDLEWAREREST_PORT*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Middleware_porta.png)

Nas abas [ ***Integração***], [***Mercos*** ] informar o tempo em minutos em que a integração deverá ser executada.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Middleware_intgeracao.png)

Acessar a aba [ ***Configurações por Empresa*** ], editar a empresa que fará integração com Mercos.

Na aba [ ***7 – Integração***], [***Mercos*** ] informar:

**URL Base API:** esta informação deve ser fornecida pela Mercos;

**Token da Aplicação ( Apllication token):** esta informação deve ser fornecida pela Mercos;

**Token da Filial ( Company Token):** esta informação deve ser fornecida pela Mercos;

**Timeout Web-Service ( em segundos):** tempo de timeout para comunicação;

**Sincronizar a partir de:** data inicial de sincronização.

O sistema irá realizar a sincronização a partir da data indicada, zerando a data para que o fluxo de sincronização seja continuo até a data atual.

Serão sincronizados os cadastros de produtos, classes, tabela de preços, estoque, cliente, categorias, transportadoras, condições de pagamento e pedidos.

A exportação de classes e categorias será realizada conforme parâmetros definidos acima.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Middleware_empresa.png)
