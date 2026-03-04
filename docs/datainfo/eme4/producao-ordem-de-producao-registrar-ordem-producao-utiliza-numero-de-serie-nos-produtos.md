---
title: EME4 – Produção – Ordem de Produção – Registrar Ordem Produção
  – Utiliza Número de Série nos Produtos
date: '2020-07-03'
description: EME4 – Versão 05.03.00 | Possibilidade de efetuar o controle de
  número de série nos produtos, importação de produtos com números de série, geração
  automática de números de série e alteração de informações.
categories:
- EME4
- Produção
tags:
- Importações
- NúmerosSérie
slug: producao-ordem-de-producao-registrar-ordem-producao-utiliza-numero-de-serie-nos-produtos
featured_image: ''
---

**EME4 – Versão 05.03.00**| Possibilidade de efetuar o **controle de número de série** nos produtos, importação de produtos com números de série, geração automática de números de série e alteração de informações.

# **Configuração**

## **Empresas**

Elementos Fundamentais > Estrutura Interna > Empresas

Editar empresa, acessar a aba [ ***Configurações Produtos***], marcar a opção [***Utiliza Número de Série nos Produtos***] e [***Confirmar*** ].

![](/images/2020/07/NumeroSerie_01.png)

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção

Editar tipo de documento ordem de produção.

Nas abas [ ***Integração Documento***], [***Estoque Produzido***], marcar [***Incluir Entrada Nro. de Série*** ].

Nas abas [ ***Integração Documento***], [***Estoque Composição***], marcar [***Incluir Saída Nro. de Série***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NumeroSerie_01_.png)

## **Famílias Produtos**

Elementos Fundamentais > Produtos > Famílias Produtos

Editar o produto, acessar as abas [ ***Produtos***], [***Outros Dados***], [***Geral***], marcar a opção [***Controle Número Série***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_05.png)

Para que a opção [ ***Controle Número Série*** ] possa ser marcada é necessário, obrigatoriamente, que o produto não possua saldo em estoque.

Caso a mensagem de aviso abaixo seja mostrada deve-se fazer, portanto, a saída/baixa total do produto no estoque.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_06.png)

# **Utilização**

## **Importações**

Integração Externa > Integração Padrão > Importações

Para efetuar a importação de produtos e seus números de série é necessário que:

- arquivo de importação com nome “INVPROD.txt”;
- leiaute “LayoutImpPadM3” cadastrado;
- código do tipo de operação cadastrado como padrão de movimentação de estoque Inventário Entrada Direta e com tipo de documento vinculado e;
- release 1.86.32 (e/ou posteriores).

A execução da importação gerará um único documento com os itens a serem atualizados (saldo e preço de custo).

### **Leiaute do Arquivo de Importação**

O arquivo de importação deve possuir a seguinte estrutura e com os campos separados por “|” (pipe):

- Código do Tipo de Operação;
- Código da Filial;
- Código do Produto;
- Quantidade;
- Preço de Custo;
- Data Entrada;
- Código Almoxarifado (opcional)
- Número de Série (opcional, sendo os números separados por “;”).

Exemplo 1 – INVPROD.txt:

|111|1|733.696.470.205|5|1,99|30062020||B1;B2;B3;B4;B5

Exemplo 2 – INVPROD.txt:

|111|1|733.100.470.205|5|5,25|30062020||ALX-100001;ALX-100002;ALX-100003;ALX-100004;ALX-1000005
|111|1|733.200.470.205|3|0,75|30062020||PL-456-01;PL-456-02;PL-456-03
|111|1|733.300.470.205|2|10,15|30062020||MTPM-452100-A-XY320; MTPM-478120-A-LM710

Na tela [ ***Importações***] selecionar [***Tipo de Código do Produto***], [***Arquivo para Importação***] e [***Layout*** ].

Clicar em [ ***Importar*** ].

Caso um dos produtos no arquivo INVPROD.txt não possua controle de número de série será mostrada a mensagem:

![](/images/2020/07/NumeroSerie_02.png)

Para continuar a importação é preciso acessar [ ***Controle  Elementos Fundamentais > Produtos > Famílias Produtos***], editar família do produto “733.696.470.205”, marcar a opção [***Controle Número Série***] e [***Confirmar*** ].

Note que ao realizar a importação, com sucesso ou não, o INVPROD.txt é renomeado para INVPROD.imp.

Antes de repetir o processo de importação é necessário, então, renomeá-lo para INVPROD.txt.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_04.png)

Ao importar os produtos e seus números de série é importante que existam números de série conforme a [ ***Quantidade*** ] informada, caso contrário não será possível realizar a importação e uma mensagem de aviso será mostrada.

![](/images/2020/07/NumeroSerie_07.png)

No exemplo, acima, tem-se [ ***Quantidade*** ] = 3 e cinco números de série.

Abaixo, o mesmo arquivo, agora corrigido.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_08.png)

## **Manter/Consultar Número de Série**

Estoque > Manter/Consultar Número de Série

Na tela [ ***Manter/Consultar Número de Série*** ] são listados os números de série importados.

Os produtos estão com [ ***Status***] = [***Liberado***] e na aba [***Ocorrência Baixa Produto***] tem-se uma [***Entrada Inventário*** ] decorrente do processo de importação.

![](/images/2020/07/NumeroSerie_09-1.png)

As informações referentes aos números de série podem ser, também, alteradas.

Abaixo, por exemplo, tem-se a inutilização do produto 733.696.470.20 com número de série B5.

![](/images/2020/07/NumeroSerie_10.png)

![](/images/2020/07/NumeroSerie_11.png)

Na aba [ ***Log Alteração Número Série***] tem-se uma lista com [***Data***] [***Hora***], [***Usuário***] e [***Descrição*** ] de todas as alterações.

![](/images/2020/07/NumeroSerie_12.png)

## **Registrar Ordem Produção**

Produção > Ordem de Produção > Registrar Ordem Produção

Ao registrar uma ordem de produção envolvendo produtos com número de série tem-se as seguintes situações:

**1.** Registro da ordem de produção.

Note o campo [ ***Quantidade*** ]. No exemplo, abaixo, serão produzidos 2 filamentos.

![](/images/2020/07/NumeroSerie_13.png)

**2.** Estes 2 filamentos, por sua vez, utilizarão 4 termos retráteis (2 para cada filamento).

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_14.png)

**3.**Como o item de produto termo retrátil possui controle de número de série é necessário, então, acessar a aba [***Números de Série***] e clicar em [***+*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_15.png)

**4.**Clicar no botão [***…*** ] e selecionar os números de série.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_16.png)

**5.**Se você vai produzir 2 filamentos com 2 termos retráteis cada e informar apenas 1 número de série, ao [***Confirmar*** ] a ordem de produção, uma mensagem será mostrada alertando para a inconsistência em relação as quantidades.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_17.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_18.png)

**6.**Neste caso, basta informar os 3 números de série faltantes e clicar novamente em [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_19.png)

## **Baixar Itens Ordem Produção**

Produção > Ordem de Produção > Baixar Itens Ordem Produção

No caso do usuário optar pelo Caso de Uso Baixa por Item: O número de série é informado pelo próprio usuário de forma livre, acessando as abas ***[Ocorrência Baixa Produto], [Números Séries Baixa Item Ordem Produção]***

![](/images/2020/07/2022021077_1646048609621cb56156e45-1.png)

Ao efetuar uma baixa da ordem de produção é necessário informar os números de série que serão baixados.

Caso contrário, ao clicar em [ ***Confirmar*** ] será mostrada uma mensagem de aviso.

![](/images/2020/07/NumeroSerie_20.png)

Esta ordem de produção contempla a produção de 2 filamentos com 2 termos retráteis cada.

No caso acima está sendo efetuada a baixa parcial que envolverá, então, 1 filamento com 2 termos retráteis.

Como os termos retráteis são controlados por número de série é necessário, portanto, informar quais exatamente (quais números de série) devem ser baixados.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_21.png)

Com os números de série informados, basta então clicar novamente em [ ***Confirmar*** ].

A baixa parcial/total da ordem de produção pode ser consultada na tela [ ***Manter/Consultar Número de Série*** ].

![](/images/2020/07/NumeroSerie_25.png)

## **Pré-fixo Nro de Série**

É possível gerar números de série automaticamente a partir de um “formato pré-definido”.

Os números de série são gerados de forma sequencial a cada baixa de ordem de produção.

Elementos Fundamentais > Produtos > Famílias Produtos

Na tela [ ***Famílias Produtos***] editar o produto, acessar as abas [***Produtos***], [***Outros Dados***], [***Geral***], marcar a opção [***Controle Número Série***] e [***Confirmar*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_05.png)

Produção > Manutenção Produtos/Serviços/Composição > Manter Produtos Produzidos

No caso do usuário optar pelo Caso de Uso Baixa de Ordem total: É necessário realizar a configuração de pré-fixo número de série e quantidade de dígitos sequenciais

Na tela [ ***Manter Produtos Produzidos***] informar [***Pré-fixo Nro de Série*** ];

![](/images/2020/07/NumeroSerie_26.png)

Ainda na tela ***[ Manter Produtos Produzidos ]***, informar***[ Quantidade Dígitos Sequência Número de Série ]***e***[ Confirmar ].***

![](/images/2020/07/2022-04-27_11h38_58.png)

Ao registrar uma ordem de produção e efetuar a baixa do produto pode-se consultar os números de série gerados através da tela [ ***Manter/Consultar Número de Série*** ].

![](/images/2020/07/NumeroSerie_27.png)

Conforme o campo [ ***Pré-fixo Nro de Série***] = “TNT-2020” e a ordem de produção com [***Quantidade*** ] = “10”, ao efetuar a baixa da ordem de produção foram gerados termos retráteis com os seguintes números de série:

![](http://docs.eme4.inf.br/wp-content/uploads/2020/07/NúmeroSérie_28.png)

![](/images/2021/03/Logo_Gest_2.png) 2020043939
