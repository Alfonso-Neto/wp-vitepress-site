---
title: BRConselhos – Registro Automático de Trâmites Processos Através de um
  Botão
date: '2024-10-07'
description: Funcionalidade disponível a partir da versão 03.41.00.
categories:
- BRC
- Comissões
- Conselho Pleno
- Dívida Ativa (Jurídico)
- Fiscalização
- Secretaria
- TED
tags:
- 03.41.00
slug: brconselhos-registro-automatico-de-tramites-processos-atraves-de-um-botao
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.41.00.**

## **Descrição**

Este documento tem como objetivo principal orientar o uso da nova funcionalidade que permite a criação automática de trâmites com um simples clique em um botão. Ao realizar essa ação, o trâmite será gerado automaticamente no processo correspondente, sem a necessidade de preenchimento manual de dados.

Essa melhoria permite que o sistema registre trâmites de forma automática com base em comandos predefinidos. Dessa maneira, os usuários podem criar comandos que determinam quais trâmites serão registrados, simplificando o processo.

Os trâmites serão gerados conforme os parâmetros configurados no comando, utilizando a data atual e preenchendo automático dos campos de acordo com as definições já estabelecidas. Não será possível inserir algumas informações automaticamente, por exemplo “Define portador”, pois a função se encarrega de registrar somente o tipo de trâmite e outros dados relevantes de forma automática.

Importante: Como não haverá uma tela para o preenchimento manual de informações, o trâmite será registrado somente com os dados essenciais e automáticos, como o tipo de trâmite e a data atual.

## **Parâmetros**

**Importante: Essa funcionalidade está disponível nos seguintes IDs/módulos:**

- **ID 201/Ético**
- **ID 204/Secretaria ou Administrativo**
- **ID 205/Comissões**
- **ID 206/Fiscalização**
- **ID 207/Jurídico ou Dívida ativa**
- **ID 210/Conselho Pleno**

Como exemplo, será feita a inclusão do comando nos processos do módulo Comissões. Logo, para o exemplo detalhado neste documento, usaremos o valor correspondente ao Comissões para o parâmetro:

```
 DoDialogPage(Q.ROOT_PATH + 'pgsProcesso/RegistrarTramite.aspx?&Modulo=205&Tramite=50&ID=' + {0}, '', 900, 550);
```

### Cadastro do trâmite

O segundo passo é informar o ID do trâmite desejado no comando.
* Observação: No sistema, os módulos que possuem processos contam também com uma coleção para o cadastro de trâmites, de forma que cada um possui sua própria coleção para cadastro.*
Caminho: Comissões > Tipos de trâmites

![](/images/2024/10/2024-10-03_15h06_52.png)

Tenho o ID do tramite – sendo 35 no exemplo usado – o comando passa a ter as informações necessárias para a inclusão do mesmo na interface do processo:

```
 DoDialogPage(Q.ROOT_PATH + 'pgsProcesso/RegistrarTramite.aspx?&Modulo=205&Tramite=50&ID=' + {0}, '', 900, 550);
```

### Inclusão do comando na interface

Após informar os parâmetros conforme descrito, é preciso acessar o cadastro da interface dos processos, o caminho pode ser obtido por meio de um registro já existente ao acessar o “Modo design”:

![](/images/2024/10/2024-10-03_15h18_23.png)

Acessando o cadastro da interface, o novo comando deve ser adicionado, conforme exemplo.

![](/images/2024/10/2024-10-03_15h23_46.png)

![](/images/2024/10/2024-10-03_15h25_23.png)

Ao salvar, o comando passa a ser visível na interface e está pronto para uso.

## **Utilização**

Acesse o módulo Comissões > Processos > Selecione para visualizar um processo.

![](/images/2024/10/2024-10-03_14h38_30-2.png)

O botão “Criar trâmite Comissões” (Nome dado para botão nos Comandos da Interface) é apresentado.

![](/images/2024/10/2024-10-03_15h34_44.png)

Quando clicar no botão, apresenta mensagem “Trâmite registrado”.

![](/images/2024/10/2024-10-03_15h38_42.png)

O trâmite registrado será incluso no processo e poderá ser verificado na coleção de trâmites.

![](/images/2024/10/2024-10-03_15h29_53.png)

## **Informações Adicionais**

* Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
