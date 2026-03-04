---
title: EME4 – Elementos Fundamentais – Relacionamentos – Associação –
  Turmas
date: '2021-07-28'
description: EME4 – Versão 05.08.00 | Cadastro de turmas e planos de associação
  contemplando, também, pré-cadastros de Locais Turmas, Modalidades, Professores,
  além de Pré-Matrículas Diárias.
categories:
- EME4
- EME4 Elementos Fundamentais
tags:
- Associados
slug: elementos-fundamentais-relacionamentos-associacao-turmas
featured_image: ''
---

**EME4 – Versão 05.08.00**| Cadastro de **turmas** e**planos de associação** contemplando, também, pré-cadastros de Locais Turmas, Modalidades, Professores, além de Pré-Matrículas Diárias.

# **Turmas**

## **Planos Associação**

Elementos Fundamentais > Relacionamentos > Associação > Turmas > Planos Associação

Clicar em [ ***+*** ].

Informar [ ***Descrição***] e [***Valor Taxa*** ].

Selecionar [ ***Produto***], [***Lista de Preços***] e [***Item Tabela*** ].

Selecionar [ ***Tipo Plano***] (Diário, Mensal, Trimestral, Semestral, Anual) e informar [***Dias Vencto a Pagar*** ].

Selecionar [ ***Situação***] (Ativo, Inativo) e [***Confirmar*** ].

![](/images/2021/07/AssociacaoTurmas-8.png)

![](/images/2021/07/AssociacaoTurmas-7-1.png)

### **Turmas Plano**

Selecionar [ ***Planos Associação*** ] na grid:

#### **Inclusão Rápida**

Em [ ***Turmas Plano***] clicar em [***Inclusão Rápida*** ].

Selecionar  [ ***Turma Associação***] (uma ou mais turmas) e [***Aplicar*** ].

![](/images/2021/07/AssociacaoTurmas-9.png)

ou

#### **Incluir**

Clicar em [ ***+*** ].

Selecionar [ ***Turma Associação***] e [***Situação***] (Ativo/Inativo), [***Confirmar***] e [***Aplicar*** ].

![](/images/2021/07/AssociacaoTurmas-10-1.png)

| Ao informar [ ***Situação***] = Inativo, [***Data Inativação***] e [***Usuário Inativação*** ] serão informados automaticamente pelo sistema.

## **Turmas**

Elementos Fundamentais > Relacionamentos > Associação > Turmas > Turmas

Clicar em [ ***+*** ].

| [ ***Código*** ] da turma é gerado automaticamente pelo sistema.

Selecionar [ ***Tipo Turma*** ] (Matrícula, Pré-Matrícula).

Marcar/desmarcar [ ***Controla Turma***] (disponível somente se [***Tipo Turma***] =**Matrícula)**, [***Turma 24h***] (possui atividades 24 horas/dia ou não) e [***Exame Médico*** ] (exige ou não exame médico dos associados).

Ao marcar [ Controla Turma ]:

- controla [ ***Qtde Matrícula***] conforme [***Qtde Vagas*** ] (mostra mensagem “Quantidade de vagas  não pode ser inferior a quantidade de matrículas  existentes!”);
- habilita o campo [ ***Qtde Vagas*** ] para edição e;
- mostra registro em cinza quando no grid [ ***Turmas***], a [***Qtde Mat. Disponível*** ] = 0 (zero).

Ao marcar [ ***Turma 24h***], os campos [***Tempo Antecedência (min)***] e [***Tempo Tolerância (min)*** ] são desabilitados.

Selecionar [ ***Local***], [***Modalidade***] e [***Professor*** ].

Informar [ ***Qtde Vagas***], [***Tempo Antecedência (min)***] e [***Tempo Tolerância (min)*** ].

Selecionar [ ***Situação***] (Ativo, Inativo) e [***Confirmar*** ].

| ***(min)*** = minutos.

| [ ***Qtde Matrícula***], [***Qtde Mat. Reservadas***] e [***Qtde Mat. Disponível*** ] são atualizados conforme as matrículas realizadas, reservadas e canceladas.

| Ao informar [ ***Situação***] = Inativo, [***Data Inativação*** ] será informada automaticamente pelo sistema.

![](/images/2021/07/AssociacaoTurmas-12-1.png)

Na grid [ ***Turmas***], ao selecionar uma turma e clicar em [***Ações***], [***Recalcular Número de Dias***], é possível refazer o recálculo das quantidades conforme [***Tipo Turma*** ]:

- **Pré-Matrícula** – a quantidade de matrículas reservadas e a quantidade de matrículas disponíveis serão zeradas.

[ ***Qtde Mat. Reservadas*** ] = 0

[ ***Qtde Mat. Disponível*** ] = 0

- **Matrícula** – a quantidade de matrículas reservadas receberá o total de matrículas não canceladas existentes e a quantidade de matrículas disponíveis receberá a diferença entre o número de vagas e a quantidade de matrículas reservadas.

[ ***Qtde Mat. Reservadas***] = [***Qtde Matrícula*** ]

[ ***Qtde Mat. Disponível***] = [**Qtde Vagas**] – [***Qtde Mat. Reservadas*** ]

### **Aba Dias da Semana**

![](/images/2021/07/AssociacaoTurmas-4a.png)

### **Aba Matrículas**

![](/images/2021/07/AssociacaoTurmas-5a-1.png)

### **Aba Pré-Matrículas Diárias**

![](/images/2021/07/AssociacaoTurmas-6.png)

## **Locais Turmas**

Elementos Fundamentais > Relacionamentos > Associação > Turmas > Locais Turmas

Clicar em [ ***+*** ].

Informar [ ***Código***], [***Descrição***] e [***Confirmar*** ].

![](/images/2021/07/AssociacaoTurmas-1.png)

## **Modalidades**

Elementos Fundamentais > Relacionamentos > Associação > Turmas > Modalidades

Clicar em [ ***+*** ].

Informar [ ***Descrição***] e [***Confirmar*** ].

| [ ***Código*** ] da modalidade é gerado automaticamente pelo sistema.

![](/images/2021/07/AssociacaoTurmas-2.png)

## **Professores**

Elementos Fundamentais > Relacionamentos > Associação > Turmas > Professores

Clicar em [ ***+*** ].

Informar [ ***Nome***], [***Telefone***], [***E-mail***] e [***Confirmar*** ].

![](/images/2021/07/AssociacaoTurmas-3-1.png)

## **Pré-Matrículas Diárias**

Elementos Fundamentais > Relacionamentos > Associação > Turmas > Planos Associação

Informar [ ***CPF/Código***] (e/ou [***Nome***], [***Data Nascimento***], [***Tipo Sócio***]) e [***Pesquisar*** ] (Lupa).

Selecionar [ ***Turma***] e [***Reservar*** ].

![](/images/2021/07/AssociacaoTurmas-11.png)

| O campo [ ***CPF/Código***] refere-se ao cadastro de** Pessoas Físicas** (Elementos Fundamentais > Relacionamentos > Pessoas Físicas).

| Ao pesquisar um CPF/Código (ícone lupa) cadastrado, retorna a foto do cliente/associado.

![](/images/2021/03/Logo_Gest_2.png) 2021034591
