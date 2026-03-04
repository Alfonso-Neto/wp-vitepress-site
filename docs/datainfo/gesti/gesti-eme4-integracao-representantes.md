---
title: EME4 – Gesti/EME4 – Integração Representantes
date: '2018-12-10'
description: Integração de representantes do Gesti/EME4.
categories:
- EME4
- Gesti
tags:
- Integrações
- Representantes
slug: gesti-eme4-integracao-representantes
featured_image: ''
---

Integração de **representantes** do Gesti/EME4.

# **Configuração**

## **EME4 – Layout Importação Banco Dados**

Integração Externa > Integração Banco de Dados > Layout Importação Banco Dados

As tabelas que armazenam os dados integrados precisam ter a opção [ ***Exporta*** ] marcada.

![](/images/2018/12/imagem1-27-1.png)

Para o representante cadastrado no EME4 ser integrado ao Gesti, é necessário definir para este cliente a categoria que consta no campo [ ***Categoria padrão para integração (Gesti/EME4)*** ]. Se essa categoria não existir dentro do EME4 será necessário cadastrá-la.

## **Gesti – Habilitar Funcionalidades**

Configurações > Habilitar Funcionalidades

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-52.png)

Se essa categoria não existir dentro do EME4 será necessário cadastrá-la.

## **EME4 – Planos de Classificações – Categorias**

Elementos Fundamentais > Estrutura Interna > Planos de Classificações > Categorias

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-56.png)

## **EME4 – Planos de Visualização – Categorias**

Elementos Fundamentais > Estrutura Interna > Planos de Visualização > Categorias

Vincular a categoria anterior ao plano de visualização de categorias para o cadastro de fornecedores.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/1-58.png)

## **Gesti – Habilitar Funcionalidades**

Configurações > Habilitar Funcionalidades

| Apenas o usuário **Master** gerencia essas parametrizações.

![](http://docs.eme4.inf.br/wp-content/uploads/2018/12/imagem1-28.png)

# **Utilização**

## **Gesti – Usuários**

Administração > Usuários

O cadastro do representante no Gesti  é da mesma forma que o cadastro de um usuário, com a diferença que no campo [ ***Nível de Acesso***] precisa informar** Representante** para que seja integrado.

![](/images/2018/12/imagem1-29-1.png)

## **EME4 – Importação Banco de Dados**

Integração Externa > Integração Banco de Dados > Importação Banco de Dados

Incluir registro de importação com o layout [ ***Documentos*** ].

![](/images/2018/12/imagem1-30-1.png)

Na grid [ ***Ocorrência Importação BD*** ] são apresentados os registros importados.

![](/images/2018/12/imagem1-31-1.png)

## **EME4 – Representantes**

Elementos Fundamentais > Relacionamentos > Representantes

O representante cadastrado dentro do EME4 será integrado ao Gesti.

![](/images/2018/12/imagem1-32-1.png)

| As alterações efetuadas no EME4 no representante integrado no Gesti irão refletir no Gesti também.

Já para que as alterações efetuadas no Gesti ocorram também no EME4 é necessário realizar novamente a importação de banco de dados.
