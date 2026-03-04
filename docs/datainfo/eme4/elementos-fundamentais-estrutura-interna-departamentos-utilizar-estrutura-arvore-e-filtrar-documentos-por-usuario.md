---
title: EME4 – Elementos Fundamentais – Estrutura Interna – Departamentos
  – Utilizar Estrutura Árvore e Filtrar Documentos por Usuário
date: '2021-01-12'
description: EME4 – Versão 04.04.00 | Parâmetros [ Utilizar Estrutura Árvore
  Departamento ] e [ Filtrar Documento por Usuário Departamento ] restringem a visualização
  de documentos conforme usuário e o nível hierárquico por departamento.
categories:
- EME4
- EME4 Elementos Fundamentais
tags:
- Departamentos
- Hierarquias
slug: elementos-fundamentais-estrutura-interna-departamentos-utilizar-estrutura-arvore-e-filtrar-documentos-por-usuario
featured_image: ''
---

**EME4 – Versão 04.04.00**| Parâmetros [***Utilizar Estrutura Árvore Departamento***] e [***Filtrar Documento por Usuário Departamento*** ] restringem a visualização de documentos conforme usuário e o nível hierárquico por departamento.

| Essa restrição está relacionada aos **“papéis” desempenhados pelos usuários** em seus respectivos departamentos e diretorias. Ao marcar os parâmetros, os usuários poderão acessar apenas os **documentos de sua autoria**, os coordenadores poderão acessar os próprios documentos e dos usuários diretamente sob sua alçada,  ou seja, o coordenador e cargos superiores também terão acesso à todos os documentos. |

# **Configuração**

## **Parâmetros Empresas**

Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Permissão Acesso Documento

Na aba [ ***Permissão Acesso Documento***] marcar [**Utilizar Estrutura Árvore Departamento**] e [**Filtrar Documentos por Usuário Departamento** ].

Em [ ***Padrões Docto Filtro Departamento*** ] informar os padrões de documentos que serão filtrados para essa restrição de visualização.

Assim serão criados níveis hierárquicos por departamento e somente o **usuário logado** poderá visualizar **seus documentos** e os documentos do nível hierárquico abaixo.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/01/FiltrarDocUsuario_1.png)

O parâmetro [ **Filtrar Documentos por Usuário Departamento**] só pode ser marcado quando o parâmetro [**Utilizar Estrutura Árvore Departamento** ] está marcado.

O parâmetro [ **Utilizar Estrutura Árvore Departamento** ]  é utilizado *apenas* para alterar a forma de visualização em [***Elementos Fundamentais > Estrutura Interna > Departamentos***] que está descrito abaixo.

## **Parâmetros Usuário**

Elementos Fundamentais > Configurações Gerais > Parâmetros Usuário > Produção

Em [ ***Produção*** ] existem os parâmetros: 
[ **Ignorar Hierarquia Depto (Visualização Documentos)** ]  e
[ **Permitir Visualização Horizontal Hierarquia Depto (Visualização Documentos)** ] .

![](/images/2021/01/parametros-usuario-1024x280.jpg)

Ao marcar [ ***Ignorar Hierarquia Depto (Visualização Documentos)***], o usuário poderá visualizar** qualquer documento**, ignorando as autorizações por departamento.

Ao marcar [ **Permitir Visualização Horizontal Hierarquia Depto (Visualização Documentos)** ], o usuário continuará visualizando os documentos de acordo com as hierarquias, porém em relação ao seu departamento, poderá visualizar não somente os documentos criados por ele, mas de qualquer usuário do mesmo departamento.

| Estes dois parâmetros serão apresentados somente se [ ***Filtrar Documentos por Usuário Departamento***] (em** Parâmetros Empresa**) estiver marcado.

# **Utilização**

## **Departamentos**

Elementos Fundamentais > Estrutura Interna > Departamentos

Opção [ ***Utilizar Estrutura Árvore Departamento*** ] desmarcada.
Visualização dos departamentos somente em [ ***Modo**Grade*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/01/FiltrarDocUsuario_3.png)

Opção [ ***Utilizar Estrutura Árvore Departamento*** ] marcada.
Visualização dos departamentos em [ ***Modo Árvore*** ] .

![](http://docs.eme4.inf.br/wp-content/uploads/2021/01/FiltrarDocUsuario_2.png)

![](/images/2021/09/LogoGesti.png) 2019082200
![](/images/2021/09/LogoGesti.png) 2020028634
![](/images/2021/09/LogoGesti.png) 2021073003 – Revisão documento
