---
title: EME4 – Contabilidade – Documentos – Registrar Documentos
  Contabilidade – Reverter Lançamento
date: '2019-01-03'
description: EME4 – Versão 04.02.00 | Possibilidade de reversão de lançamentos
  contábeis consistindo na duplicação do lançamento e inversão da natureza da conta
  contábil do documento lançado direto na contabilidade.
categories:
- EME4
- EME4 Contabilidade
tags:
- LançamentosContábeis
slug: contabilidade-documentos-registrar-documentos-contabilidade-reverter-lancamento
featured_image: ''
---

**EME4 – Versão 04.02.00**| Possibilidade de **reversão de lançamentos contábeis** consistindo na duplicação do lançamento e inversão da natureza da conta contábil do documento lançado direto na contabilidade.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Contabilidade > Contabilidade

Marcar [ ***Permite Gerar Reversão do Lançamento***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/0.png)

# **Utilização**

## **Registrar Documentos Contabilidade**

Contabilidade > Documentos > Registrar Documentos Contabilidade

Marcar [ ***Reverter Lançamento***] e informar [***Data Reversão***] e [***Confirmar*** ] para reverter o lançamento.

![](/images/2019/01/1-78.png)

Na lista, os lançamentos de reversão terão a coluna [ ***Documento Reversão*** ] marcada.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/2.png)

O documento de reversão possui natureza das contas invertida e a cotação do dólar permanece a mesma, independente se foi ou não informada uma cotação para a data da reversão.

![](/images/2019/01/3-1.png)

## **Importar Lançamentos**

Contabilidade > Documentos > Importar Lançamentos

É possível realizar a importação de lançamentos com reversão.

No arquivo de importação as posições dos registros da reversão são 9 e 10, onde primeiro informa-se [ ***T*** ] que indica que será feita a reversão e depois a data da reversão no formato ano, mês e dia.

| Ao **importar um lançamento sem reversão** não é necessário informar as posições 9 e 10 do arquivo a ser importado.

![](/images/2019/01/7-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/4.png)

Após importado, será gerado também o documento de reversão.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/5.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/01/6.png)
