---
title: Totali Middleware – Integração Webstore
date: '2024-01-08'
description: ExpoTotali Middleware – Versão 6.4 | Integração com E-Commerce
  Webstore A Webstore é uma plataforma de E-commerce que oferece suporte e funcionalidades
  em todos os aspectos que envolvem uma operação de comércio online.
categories:
- Documentação
- E-Commerce
- Totali
tags: []
slug: totali-middleware-integracao-webstore
featured_image: ''
---

**ExpoTotali Middleware – Versão 6.4** | Integração com E-Commerce Webstore

**A Webstore** é uma plataforma de E-commerce que oferece suporte e funcionalidades em todos os aspectos que envolvem uma operação de comércio online.

# **Configurações**

## Totali Config

No cadastro de filiais, selecione a filial que será usada no E-Commerce e marque a opção [Exportar para Web?]

![](/images/2022/12/Filial-Web.png)

Em Produto > Classes, clique em cada item e marque a opção [Mostrar na Web?].

![](/images/2024/01/Config_Classes.png)

Em Produto > Departamento, selecione o departamento desejado no menu e marque a opção [Mostrar na Web?].

![](/images/2024/01/Config_Departamento.png)

Caso seja utilizado algum Subestoque, deverá ser marcada a opção [Exportar para Web]. No caso e uso do estoque PADRÃO, o mesmo deverá ser configurado para se o estoque usado nas operações de E-Commerce.

A configuração deverá ser feita via banco de dados, preferencialmente pela consultoria da Totali. O campo [MULWEB] da tabela [TD_MUL], deverá estar como “T”.

Comando:

* select mulweb, * from td_mul*

![](/images/2022/12/Subestoque.png)

## Banco de Dados

Checar se os parâmetros abaixo estão devidamente configurados, conforme abaixo, nas tabelas tt_pcs e tt_ips, via banco de dados.

Comandos:

```sql
select * from tt_pcs tp
where tp.nompcs in (‘MIDDLEWAREREST_HOST’ , ‘MIDDLEWAREREST_PORT’)

select * from tt_ipc ti
where id_pcs in (’97’,’98’)
```

![](/images/2024/01/Parametros-Integracao-Webstore.png)

## WSMiddleware

Nas abas [ ***Integração***], [***Webstore***], marcar [***Ativada***] e informar [***Tempo (em minutos)*** ] (de quanto em quanto tempo será executada a integração).

![](/images/2024/01/Ativa-Integracao-Webstore.png)

Acesse a aba [ ***Configurações por Empresa*** ], edite a empresa que fará a integração com a Webstore.

![](/images/2024/01/Integracao-Webstore-II-1.png)

Nas abas [ ***7 –* Integração **], [***Webstore*** ] informe todos os campos com os dados obtidos junto à administração da Webstore.

![](/images/2024/01/Integracao-Webstore-I.png)

## API Webstore

A API Webstore recebe Categorias, Produtos e Fabricantes.

![](/images/2024/01/Webstore-Dados-Integrados.png)

- **Categorias**: São os dados das seguintes tabelas: TD_DEP, TD_CLI1, TD_CLI2, TD_CLI3 ou TD_CLI4 que devem estar marcadas como “True”.
- **Produtos**: Precisa marcar [Enviar para E-Commerce?] e informar [Peso Líquido] na aba [Grade] do cadastro de Produtos. Verificar também se o produto possui estoque positivo e preço de venda informado.
- **Fabricantes**: São as marcas que têm como origem, as informações da tabela TT_MAR do Commerce.

## Totali Backoffice

### Exportar Produtos

Informe a [Descrição] que será usada na plataforma Webstore em [Produto], aba [E-Commerce].

![](/images/2024/01/Cadastro-de-Produtos-II.png)

Clique em [Editar] e insira os detalhes do produto que aparecerão na loja. Insira o texto entre os sinais  de maior e menor `<BODY>`texto aqui.

![](/images/2024/01/Cadastro-de-Produtos-III.png)

Marque a opção [Enviar para E-Commerce?] na aba [Itens] > [Grade]. Essa opção pode estar em posição diferente na aba. Percorra o grid até encontrar e, se preferir, clique e arraste para um nova posição para facilitar o acesso.

![](/images/2024/01/Exporta_Webstore_envia_ecommerce.png)

Informe [Peso Líquido] na aba [Itens] > [Grade].

![](/images/2024/01/Cadastro-de-Produtos.png)

**IMPORTANTE**: A plataforma Web Store não importa produtos com decimais, assim, certifique-se de que no cliente, não haja produtos com essa opção marcada no cadastro de produtos do Backoffice. Acesse a aba [Produtos], guia [Complementos > Outros] e verifique se a opção [Usa Decimais] está marcada. Caso sim, desmarque e grava novamente o cadastro.

### Plano de Pagamento E-Commerce

Alternativamente, poderá ser definido um Plano de Pagamento automático para as vendas feitas na plataforma Webstore, assim, todos as vendas realizadas, ao serem integradas com a retaguarda da Totali, já assumirão o plano de pagamento definido como padrão.

Acesse: **Principal > Tabelas > Planos de Pagamento > aba Características** e faça o cadastro de um novo plano de pagamento ou defina como padrão, um plano já cadastrado. Marque a opção [** Plano Padrão para vendas E-Commerce**] e salve o cadastro.

![](/images/2024/01/Webstore_Plano.png)

### Vendedor E-Commerce

Também poderá ser definido um Vendedor automático para as vendas feitas na plataforma Webstore, assim, todos as vendas realizadas, ao serem integradas com a retaguarda da Totali, já assumirão o vendedor definido como padrão.

Acesse: **Principal > Usuários > Cadastro > aba Complemento** e faça o cadastro de um novo usuário ou defina como padrão, um usuário já cadastrado. Marque a opção [** Vendedor Padrão para E-Commerce**] e salve o cadastro.

![](/images/2024/01/Webstore_Vendedor.png)

![](/images/2021/09/LogoGesti.png) [20230117267](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=20230117267)

![](/images/2021/09/LogoGesti.png) [2025038184](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025038184)
