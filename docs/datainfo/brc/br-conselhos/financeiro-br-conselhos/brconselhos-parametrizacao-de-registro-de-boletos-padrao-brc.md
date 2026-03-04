---
title: BRConselhos – Parametrização de Registro de boletos – Padrão BRC
date: '2023-06-21'
description: Possibilitar o registro on-line dos boletos no banco, sem a necessidade
  de geração de arquivos de remessa.
categories:
- _Índice Documentação
- BR Conselhos
- BRC
- Financeiro
- Novidades
- Segurança
- Versão 03
tags: []
slug: brconselhos-parametrizacao-de-registro-de-boletos-padrao-brc
featured_image: ''
---

**Possibilitar o registro on-line dos boletos no banco, sem a necessidade de geração de arquivos de remessa.**

O arquivo de  remessa **é um documento que serve para realizar o registro de um boleto e outros meios de pagamentos, como o débito automático**.

A integração bancária **é a centralização das informações que possibilitam controlar as transações de uma empresa**

 Possibilitar o registro on-line dos boletos no banco, sem a necessidade de geração de arquivos de remessa, é possível através de parametrizações no sistema.

O funcionamento ocorre por Middlware (Dynamo do Aws), que recebe as requisições de registros de boleto de forma padronizada, mesmo que para bancos diferentes, fazendo a diferenciação entre eles. Portanto fica a cargo do Middleware fazer a comunicação com a solução de terceiro (banco, protesto, etc..).

Dependendo do serviço, serão gerados movimentos e armazenadas informações no cliente.

As configurações desta padronização de funcionalidade ocorrem no sistema BRConselhos© nos caminhos descritos a seguir:

Deve-se configurar em **Financeiro>Informações Bancárias>Carteira de Cobrançaas parametrizações de integração de registro de boleto**

[![](/images/2023/06/2023-07-14_11h29_28.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/06/2023-07-14_11h29_28.png)

Também é primordial que em **Parâmetros do módulo financeiro>Geral>Integração de Boleto Registrado> Banco para Integração>** as informações estejam condizentes com as informações da carteira de cobrança:

[![](/images/2023/06/2023-07-12_14h30_48.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/06/2023-07-12_14h30_48.png)

Tais configurações devem estar presentes também em **Parâmetros>Integrações>** onde tanto as configurações gerais quanto os padrões da funcionalidade devem estar registrados:

[![](/images/2023/06/2023-07-12_14h33_03.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/06/2023-07-12_14h33_03.png)

[![](/images/2023/06/2023-07-12_14h34_08.png)](https://docs.datainfo.inf.br/wp-content/uploads/2023/06/2023-07-12_14h34_08.png)

De acordo com a  **Lei** nº 13.709 (**Lei** Geral de Proteção de Dados – **LGPD**)

**T*odo conteúdo relacionado à BRConselhos**©**, incluindo, sem limitação, o texto, Ícones de botões, imagens de software, scripts, gráficos, recursos interativos e o link (“Conteúdo”) bem como as marcas e logotipos de clientes de conselhos, pertencem ou são licenciados à BRConselhos**©** e estão protegidos por legislação. É expressamente proibida a cópia ou utilização indevida deste material no ambiente externo sem a prévia autorização do BRConselhos**©**. Você automaticamente assumirá a responsabilidade civil e/ou criminal por qualquer utilização indevida do conteúdo e marca do Produto BRConselhos**©**.***
