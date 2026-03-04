---
title: EME4 – Vendas – Processo Industrialização Cooperado – Processos/Contratos
  Industrialização Cooperado – Controle de Saldos e Rastreio por Documento
date: '2021-05-21'
description: EME4 – Versão 05.07.00 | Controle de Operação de Processo de Industrialização
  de Cooperado envolvendo contrato com cooperados para compra de matérias-primas usadas
  em produção de produtos do próprio cooperado. Contempla o controle de saldo de matérias-primas
  por contrato/processo de industrialização do cooperado, bem como rastreio por documento
  das baixas/consumo das matérias-primas.
categories:
- Coonagro
- EME4
tags:
- Cooperados
- ProcessosIndustrialização
slug: vendas-processo-industrializacao-cooperado-processos-contratos-industrializacao-cooperado-controle-de-saldos-e-rastreio-por-documento
featured_image: ''
---

**EME4 – Versão 05.07.00**| Controle de **Operação de Processo de Industrialização de Cooperado** envolvendo contrato com cooperados para compra de matérias-primas usadas em produção de produtos do próprio cooperado. Contempla o controle de saldo de matérias-primas por contrato/processo de industrialização do cooperado, bem como rastreio por documento das baixas/consumo das matérias-primas.

# **Configuração**

## **Tipos de Documentos**

Elementos Fundamentais > Tipos de Documentos > Vendas > Pedidos Vendas/Notas Fiscais/Devoluções Vendas
Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção

Criar/editar tipo de documento.

Na aba [ ***Integração Documento***] marcar [***Processo Industrialização*** ].

Na aba [ ***Processo Industrialização***] marcar  [***Atualizar Saldo Proc. Industrialização***], [***Gerar Oco. Proc. Industrialização***], selecionar [***Forma Integração***] =**Automático** e [***Confirmar*** ].

| Ao utilizar um tipo de documento **Pedido de Venda** com o processo de industrialização configurado, as informações do processo de industrialização do item/composição constantes nas abas [***Produto***], [***Info. Proc. Industrialização***] estarão disponíveis para** edição***.*

Para os demais documentos – **Notas Fiscais de Vendas, Devoluções de Vendas e Ordens de Produção**– estas informações estarão disponíveis apenas para **leitura**.

### **Pedidos Vendas**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado_TipoDoc_PedidoVenda.png)

### **Notas Fiscais**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado_Cooperado_TipoDoc_NFVenda.png)

### **Devoluções Vendas**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado_TipoDoc_NFVendaDevolucao.png)

### **Ordem de Produção**

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado_TipoDoc_OrdemProducao.png)

## **Configurações Processo Industrialização Cooperado**

Vendas > Processo Industrialização Cooperado > Configurações Processo Industrialização Cooperado

Permite efetuar as configurações de processo/contrato de industrialização dos cooperados por filial.

Selecionar [ ***Filial***], informar [***Val. Unit. Industrialização***] e [***Val. Unit. Sacaria***] e [***Confirmar*** ].

![](/images/2021/05/Cooperado-43-1.png)

# **Utilização**

## **Processos/Contratos Industrialização Cooperado**

Vendas > Processo Industrialização Cooperado > Processos/Contratos Industrialização Cooperado

### **Filtrar por Produto/Situação**

Selecionar [ ***Produto***] e/ou [***Situação*** ] (Todos/Com Saldo PV ] para filtrar os processos/contratos de industrialização cooperado.

![](/images/2021/05/Cooperado-1-1.png)

![](/images/2021/05/Cooperado-3-1.png)

![](/images/2021/05/Cooperado-4-1.png)

### **Incluir Processo/Contrato**

![](/images/2021/05/Cooperado-5-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-6.png)

#### **Cabeçalho**

**Base Saldos:** data base para saldos do processo/contrato;

**Nro. Contrato:** numérico sequencial gerado automaticamente pelo sistema (não editável);

**Status:** situação do processo/contrato (Não Liberado/Liberado);

**Filial: referência para cadastro de [ *Filiais* ];**

**Cliente:**referência para cadastro de [***Clientes*** ] (considerará todos os clientes da mesma raiz do CNPJ);

**Emissão:** data da emissão do processo/contrato;

**Vencto Financeiro:** data do vencimento financeiro do processo/contrato;

**Índ. Financeiro **: referência para cadastro de [***Índices Financeiros*** ];

**Câmbio**: valor da moeda;

**Tipo Taxa:** Tela ou Ptax.

**Status Financeiro**: Aberto (= 0), Parcial (> 0 e < Valor Total), Liberado (= Valor Total) ou Cancelado. Atualizado conforme adiantamentos vinculados (não editável).

**Valor Financ. Adto**: atualizado conforme total de adiantamentos de clientes quando vinculados ao processo (não editável);

**Valor Total (Produtos)**: atualizado conforme valor total em reais dos produtos quando vinculados ao processo (não editável);

**Observações**;

#### **Aba Produtos**

**Produto **: referência para cadastro [***Produto Composição Produzido*** ];

**Unidade **: referência para cadastro [***Produto Composição Produzido***] carregada ao selecionar [***Produto Composição*** ] (não editável);

**Status Compra**: Definir, Comprar, Comprado, Recebido-Parcial, Recebido-Total e Estoque Coonagro;

**Prev. Retirada**: data de previsão de retirada do produto;

**Quantidade**;

**Valor Unit. Moeda**: valor unitário da moeda financeira;

**Valor Unit**: valor unitário da moeda financeira;

**Valor Total**: Quantidade * Valor Unit. Moeda (não editável);

**Status PV (Qtde)**: Aberto (= Valor Total), Parcial (> 0 e < Valor Total), – Fechado (= Valor Total) e Cancelado.  Atualizado conforme Pedidos de Vendas vinculados ao processo (não editável).

**Valor PV**: atualizado conforme Pedidos de Vendas vinculados ao processo (não editável);

**Qdade PV**: atualizado conforme Pedidos de Vendas vinculados ao processo (não editável);

**Saldo Qdade PV**: atualizado conforme Pedidos de Vendas vinculados ao processo (não editável);

**Status NF (Qtde)**: Aberto (= Valor Total), Parcial (> 0 e < Valor Total), Fechado (= Valor Total) e Cancelado. Atualizado conforme Notas Fiscais de Vendas vinculadas ao processo (não editável);

**Valor NF**: atualizado conforme Notas Fiscais de Vendas vinculadas ao processo (não editável);

**Qdade NF**: atualizado conforme Notas Fiscais de Vendas vinculadas ao processo (não editável);

**Valor NF Dev**: atualizado conforme Notas Fiscais de Devoluções de Vendas vinculadas ao processo (não editável);

**Qdade NF Dev**: atualizado conforme Notas Fiscais de Devoluções de Vendas vinculadas ao processo (não editável);

**Valor NF Geral**: Valor NF – Valor NF Dev (não editável);

**Qdade NF Geral**: Qdade NF – Qdade NF Dev (não editável);

**Saldo Qdade NF**: Saldo Qdade PV – Qdade NF Geral (não editável);

**DI:** campo alfanumérico informado pelo usuário;

**Armazém **: referência para o cadastro de [***Identificações/Pessoas Jurídicas*** ];

**Observações**;

| Note que ao incluir o processo/contrato, [ ***Status***] =**Não Liberado**.

![](/images/2021/05/Cooperado-7-1.png)

## **Registrar Pedidos Vendas**

Vendas > Pedidos Vendas > Registrar Pedidos Vendas

![](/images/2021/05/Cooperado-8-1.png)

### **Abas Info. Proc. Industrialização – Geral**

Na aba [ ***Geral***] tem-se diversas informações do processo de industrialização como, por exemplo, [***Valor Unit Industrialização***] e [***Valor Unit. Sacaria*** ] (conforme valores constantes em Vendas > Processo Industrialização Cooperado > Configurações Processo Industrialização Cooperado).

Note, também, os campos com valores específicos para Cooperado e Coonagro que são preenchidos somente após a inclusão das composições.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-9.png)

### **Abas Info. Proc. Industrialização – Composições**

Selecionar [ ***Produto***], informar [***Qdade Unit***] e [***Inclusão Rápida PEPS*** ].

A partir da **inclusão rápida via PEPS** serão buscados produtos de processo industrialização que contenham saldo (quantidade), com processos em que sua Data Base Saldo esteja vigente (menor que data do documento) e de processos cujo clientes sejam da mesma raiz do CNPJ do cliente do documento. Serão incluídos itens até que a quantidade requerida seja atendida.

Caso a inclusão rápida via PEPS não encontre quantidades/saldo suficiente para atender a quantidade a produzir será apresentada mensagem ao usuário e o processo será finalizado sem efetuar as inclusões de composição. O usuário poderá incluir manualmente a quantidade faltante como [ ***Tipo M.P.***] = **Coonagro** e o PEPS refeito para completar a quantidade faltante.

Ao incluir manualmente uma composição de processo de industrialização com [ ***Tipo M.P.***] =**Cooperado** não será permitida a seleção de um processo cujo saldo já tenha sido utilizado no mesmo item produzido.

Somente será possível efetuar edição de composições de processo de industrialização com [ ***Tipo M.P.***] =**Coonagro,** caso contrário não será possível trocar o processo vinculado. A alteração da quantidade da composição será possível desde que o processo contenha saldo, caso contrário, para qualquer outro tipo de alteração deve-se excluir a composição/processo e reincluir manualmente com a quantidade desejada.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-10.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-11.png)

Ao selecionar [ ***Produto***] e clicar em [***Inclusão PEPS***] é possível visualizar as informações na aba [***Matéria Prima*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-12.png)

Tem-se, também, informações na aba [ ***Composições*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-13.png)

Os itens da composição do produto podem ser adicionados, também, através do botão [ ***+*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-15.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-14.png)

**Produto **: referência para cadastro [***Produto Composição Produzido*** ];

**Unidade **: referência para cadastro [***Produto Composição Produzido***] carregada ao selecionar [***Produto Composição*** ] (não editável);

**Tipo M.P.**: tipo de matéria-prima (Coonagro ou Cooperado);

**Insumo **: editável somente se [***Tipo M.P.***] =**Coonagro**;

| Ao marcar [ ***Insumo*** ], não soma nos valores do produto acabado.

**Proc. Industrialização **: referência para cadastro [***Processo/Contrato Industrialização Cooperado***]. Editável somente se [***Tipo M.P.***] =**Cooperado;**

**Qdade Unit.**: ao selecionar [***Produto*** ] sugere quantidade unitária da composição de acordo com a ficha de matérias-primas configuradas;

**Qdade Total**: Quantidade * Qdade Unit. (não editável);

**Valor Unit.**: se [***Tipo M.P.***] =**Cooperado,** carregará o valor unitário definido no processo de industrialização; se [***Tipo M.P.***] =**Coonagro,** valor unitário informado pelo usuário;

**Valor Total**: Qdade Total * Valor Unit. (não editável);

**% Quebra **: editável somente se [***Tipo M.P.***] =**Cooperado;**

Ao selecionar [ ***Proc. Industrialização***] sugere [***Quebra Técnica (%)***] definida em [***Produto Composição Produzido***], abas [***Garantias Produto***], [***Ficha Técnica*** ];

**Valor Unit. Quebra**: Valor Unit. * % Quebra (não editável);

**Valor Total Quebra**: Valor Total * % Quebra (não editável);

![](/images/2021/05/Cooperado-16-1.png)

| O [ ***Nro Contrato***] =**19** não consta na lista porque seu [***Status***] =**Não Liberado**.

![](/images/2021/05/Cooperado-17-1.png)

![](/images/2021/05/Cooperado-18-1.png)

Após a liberação, o [ ***Nro Contrato***] =**19** passa, então, a estar disponível na lista de processos/contratos industrialização cooperado.

![](/images/2021/05/Cooperado-19-1.png)

E pode ser selecionado no pedido de venda.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-20.png)

| Note que ao alterar a [ ***Quantidade*** ] de um produto (no exemplo, de 3 para 5) onde existam composições já associadas a um processo de industrialização é mostrada uma mensagem de alerta.

![](/images/2021/05/Cooperado-21a-1.png)

Ao clicar no [ ***OK***] da mensagem, os itens da aba [***Composições*** ] serão excluídos sendo, necessário, então reincluí-los para que a composição da nova quantidade de produtos informada (no caso, 5) seja corretamente calculada.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-22.png)

### **Ações – Vincular Adiantamentos Cliente**

Apresenta grid de documentos de adiantamentos de clientes a serem selecionados e vinculados ao processo.

![](/images/2021/05/Cooperado-23-1.png)

Basta dar dois cliques no adiantamento que se deseja vincular ao processo/contrato.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-24.png)

Na aba [ ***Documentos Adto. Cliente*** ] do processo/contrato de industrialização cooperado é incluída a ocorrência do documento de adiantamento ao cliente e efetuado recálculo do saldo financeiro de adiantamento do cliente.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-25.png)

### **Ações – Desvincular Adiantamentos Cliente**

Apresenta grid de documentos de adiantamentos de clientes já vinculados ao processo posicionado a serem selecionados.

![](/images/2021/05/Cooperado-26-1.png)

Basta dar dois cliques no adiantamento que se deseja desvincular do processo/contrato.

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-27.png)

Na aba [ ***Documentos Adto. Cliente*** ] do processo/contrato de industrialização cooperado é excluída a ocorrência do documento de adiantamento ao cliente e efetuado recálculo do saldo financeiro de adiantamento do cliente.

### **Ações – Recalcular Saldo Proc./Contrato Industrialização**

Clicar em [ ***Ações***], [***Recalcular Saldo Proc./Contrato Industrialização*** ] para efetuar o recálculo dos saldos do processo/contrato selecionado.

![](/images/2021/05/Cooperado-28-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-29.png)

## **Cancelar Item Pedido**

Vendas > Pedidos Vendas > Cancelar Item Pedido

### **Cancelamento Total**

Para efetuar o cancelamento total do pedido (ex.: 24196) deve-se informar [ ***Histórico***], selecionar o pedido de vendas na aba [***Produtos***] e clicar em [***Cancelar Selecionados*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-30.png)

Na grid de pedidos de venda é possível visualizá-lo, então, com [ ***Situação***] =**Cancelado.**

![](/images/2021/05/Cooperado-31-1.png)

### **Cancelamento Parcial**

Para efetuar o cancelamento parcial do pedido (ex.: 24197) deve-se informar [ ***Histórico***], selecionar o pedido de vendas na aba [***Produtos*** ].

Em [ ***Ocorrências Cancelamento Item***], clicar em [***+***], informar [***Quantidade Cancelada***], selecionar [***Histórico Ocorrência***] e clicar em [***Confirmar***] e [***Aplicar*** ].

![](/images/2021/05/Cooperado-32-1.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2021/05/Cooperado-33.png)

No pedido de vendas, abas [ ***Produto***], [***Outros Dados***], é possível visualizar [***Valor Cancelado*** ].

![](/images/2021/05/Cooperado-34-1.png)

Na aba [ ***Itens Produto Pedido Venda Indust. Coop.*** ] do processo/contrato de industrialização cooperado são incluídas as ocorrências dos cancelamentos  (total e parcial) dos pedidos de venda.

![](/images/2021/05/Cooperado-41-1.png)

## **Liberar Pedido Faturamento**

Vendas > Faturamento > Liberar Pedido Faturamento

Ao selecionar o pedido de venda e clicar em [ ***Liberar Selecionados***] é possível, então, visualizá-lo com [***Situação***] =**Fechado**.

![](/images/2021/05/Cooperado-36-1.png)

![](/images/2021/05/Cooperado-37-1.png)

## **Registrar Notas Fiscais**

Vendas > Notas Fiscais Vendas > Registrar Notas Fiscais

Ao registrar a Nota Fiscal de Venda, na aba [ ***Produtos***], clicar em [***Ações***], [***Carregar Itens Pedido Vendas*** ].

![](/images/2021/05/Cooperado-38-1.png)

Note que nas abas [ ***Produto***], [***Info. Proc. Industrialização***], [***Geral***] é possível visualizar os novos valores em [***Valor Unit. M.P. Cooperado***] e [***Valor Total M.P. Cooperado*** ] (referentes a 2 itens, já que 1 item foi cancelado).

![](/images/2021/05/Cooperado-40b-1.png)

## **Gerar Faturamento Pedido Liberado**

Vendas > Faturamento > Gerar Faturamento Pedido Liberado

Selecionar [ ***Tipo Documento***], pedido de venda e clicar em [***Gerar Nota Fiscal*** ].

![](/images/2021/05/Cooperado-39-1.png)

Na aba [ ***Itens Produto Nota Venda Indust. Coop.*** ] do processo/contrato de industrialização cooperado é incluída a ocorrência da geração da nota fiscal de venda.

![](/images/2021/05/Cooperado-42-1.png)

![](/images/2021/03/Logo_Gest_2.png) 2021017360
