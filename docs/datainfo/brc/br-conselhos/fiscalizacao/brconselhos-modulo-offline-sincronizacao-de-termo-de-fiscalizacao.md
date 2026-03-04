---
title: BRConselhos – Módulo Offline – Sincronização de Termo de Fiscalização
date: '2024-05-23'
description: 'Descrição Nesse artigo será demonstrado a sincronização da Solução de
  Fiscalização em Campo no notebook do fiscal com o ambiente online do sistema. Esse
  processo é realizado quando o fiscal chega em uma conexão com a internet. Outras
  denominações comuns em documentos e artigos são: sincronização do ambiente de fiscalização
  offline ou sincronização do Módulo … Ler mais'
categories:
- Fiscalização
- Sem categoria
tags:
- Módulo Offline
- Sincronização
- Solução de Fiscalização em Campo
slug: brconselhos-modulo-offline-sincronizacao-de-termo-de-fiscalizacao
featured_image: ''
---

## **Descrição**

Nesse artigo será demonstrado a sincronização da Solução de Fiscalização em Campo no notebook do fiscal com o ambiente online do sistema. Esse processo é realizado quando o fiscal chega em uma conexão com a internet. Outras denominações comuns em documentos e artigos são: sincronização do ambiente de fiscalização offline ou sincronização do Módulo Offline.

## **Passo a passo**

### **Impressão do Termo de Fiscalização**

Depois do preenchimento de todos os formulários, coleta da assinatura, a impressão do termo pode ser realizada, para isso, na lista de termos de fiscalização, clique com o botão direito sobre o termo desejado, seguido de **Emitir Modelo Documento**.

![](/images/2024/01/2024-05-23_12h18_28.png)

O termo é gerado e já pode ser baixado na hora pelo navegador.

* O documento do termo é desenvolvido para cada regional, permitindo imprimir as perguntas e respostas dos formulários, a assinatura coletada e outras informações do termo e pessoas envolvidas no termo.

![](/images/2024/01/2024-05-23_12h24_49.png)

Para mais informações sobre o preenchimento do formulário de fiscalização, consulte o artigo:

> [BRConselhos – Fiscalização – Termo de fiscalização](/blog/brc/br-conselhos/fiscalizacao/copia-termo-de-fiscalizacao-modulo-fiscalizacao.md)

### **Realizando a Sincronização**

Com acesso a internet, volte a lista de termos de fiscalização, clique com o botão direito sobre o termo desejado, seguido de **Sincronizar Base Online**.

![](/images/2024/05/2024-05-23_14h26_03.png)

Confirme a sincronização pelo botão **Sim**.

![](/images/2024/05/2024-05-23_14h29_15.png)

Na sequência, note que o status da coluna Sincronizado da lista de termos de fiscalização se altera para **Sim**.

![](/images/2024/05/2024-05-23_14h33_20.png)

### **Termo Sincronizado no Destino**

O termo sincroniza com o ambiente online, adicionando o termo a lista de termos em **Fiscalização**>**Termo de Fiscalização**, com todos os dados do termo adicionados no ambiente offline e criando automaticamente uma demanda vinculada ao termo.

![](/images/2024/05/2024-05-23_15h18_08.png)

### **Informações Sincronizadas no Destino**

#### **Criação da Demanda no Destino**

Em **Fiscalização**>**Fiscalização/Demanda**, sistema cria uma demanda vinculada ao termo, com os dados do fiscalizado informados no termo.

![](/images/2024/05/2024-05-23_15h48_18.png)

Além da criação da demanda, o termo emitido, também é sincronizado para a opção **Documentos GED** da demanda.

![](/images/2024/05/2024-05-23_15h56_07.png)

#### **No Cadastro**

Para o cadastro, são sincronizados do ambiente offline novos cadastros, endereços, vinculos profissionais e formação acadêmica.

Nos ambientes offline, o sistema sinaliza em uma mensagem no topo do cadastro os dados que serão sincronizados:

![](/images/2024/05/2024-05-23_16h07_11.png)

Quanto a sincronização de endereços informados no termo, o sistema aplica uma regra de acordo com o tipo de endereço informado:

1. Industrial = Salva apenas em Outros Endereços com tipo Industrial.

2. Industrial + Correspondência = Salva em Outros Endereços com tipo Industrial e nos endereços comerciais marcando correspondência.

3. Comercial = Salva em Outros Endereços com tipo Comercial e nos endereços comerciais. **Não irá substituir caso já tenha um endereço comercial marcado como correspondência.**

4. Comercial + Correspondência = Salva em Outros Endereços com tipo Comercial e nos endereços comerciais marcando correspondência.

5. Residencial = Salva em Outros Endereços com tipo Residencial e nos endereços Residenciais. **Não substituir caso já tenha um endereço residencial marcado como correspondência**

6. Residencial + Correspondência = Salva em Outros Endereços com tipo Residencial nos endereços Residenciais marcando correspondência.

## **Informações Adicionais**

* Obs.: este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
