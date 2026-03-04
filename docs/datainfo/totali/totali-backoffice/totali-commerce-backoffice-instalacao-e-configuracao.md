---
title: Totali Backoffice – Configuração e Importação de Dados do EME4
date: '2019-03-05'
description: Totali Backoffice | Configuração e importação de dados do EME4 para o
  Totali Backoffice (envio dos dados das tabelas “temporárias” para o
  Totali).
categories:
- Totali Backoffice
tags:
- Importações
slug: totali-commerce-backoffice-instalacao-e-configuracao
featured_image: ''
---

**Totali Backoffice**| Configuração e **importação de dados do EME4** para o Totali Backoffice (envio dos dados das tabelas “temporárias” para o Totali).

# **Configuração**

Executar o **Totali Backoffice**[***TTBackof.exe*** ] disponível na pasta de instalação do Totali Backoffice.

Informar [ ***Servidor/Usuário/Senha***] do banco de dados e [***Senha/Filial*** ] do Totali.

| O **usuário e senha do administrador Totali **, cadastrado no momento da criação do banco de dados, é de** conhecimento/uso restrito da EME4**.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/ttBackof_acesso.png)

## **Importação e Exportação de Dados**

Menu > Tabelas > Importação e Exportação de Dados

| A tela [ ***Tabela de Importações e Exportações*** ] pode conter informações de tabelas já importadas/exportadas.

Para configurar a importação de uma tabela, clique no botão [ ***Inserir Novo registro*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/Confi_tabelas_imp1-1.png)

Para pesquisar uma tabela a ser configurada, digitar o nome da tabela ou rolar a barra de rolagem.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/Confi_tabelas_imp2-1-e1555605401712.png)

Selecionar as tabelas **CFOP por Produto (DCFP)**,** Clientes (CLI)**,** Câmbio (CAM)**,** Lote (LOT)**,** Preços (PRE)**,** Produtos (PRO)**,** Recebimentos (REC)**,** Saldo Lote (SLT)**,** Saldos de Estoque (SAL)**, **Usuários (USU)**e** Vendas (VEN)**.

Após selecionar as tabelas, marcar [ ***Importar***], [***Exportar***],  [***Incluir***], [***Excluir***], [***Alterar***] e [***Manter Dados Após Processamento*** ].

Clicar no botão [ ***OK*** ] para salvar as informações.

| O campo [ ***Manter Dados Após Processamento*** ] deve ser marcado apenas se a empresa deseja manter os dados nas tabelas de importação.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/Confi_tabelas_imp3-1-e1555598891185.png)

# **Importação**

Menu > Comunicação > Integração > Totall

Na aba [ ***Importação***] selecionar a(s) tabela(s) a ser(em) importada(s) e clicar no botão [***OK***].

| Recomenda-se realizar a importação das tabelas **uma a uma** e nesta **ordem:**

1o    Parceiros
2o    Produtos e CFOP dos Produtos
3o    Lotes
4o    Saldos
5o    Saldos de Lotes
6o    Usuários
7o    Preços
8o    Câmbio (somente se empresa trabalhar com câmbio/mais de uma moeda)
9o    Vendas
10o  Recebimentos

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/Importa_dados_totall2.png)

Uma barra de progresso será mostrada durante a execução da importação.

| Algumas importações demandam um pouco mais de **tempo** (ex.: Saldos de Lotes) uma vez que são criadas rotinas para ajustes de estoque no Totali Commerce Backoffice.

Após finalizar a importação, clique na aba [ ***LOG***] para consultar datas/horas e descrições dos processos executados.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/Importa_dados_totall3-e1555598848838.png)
