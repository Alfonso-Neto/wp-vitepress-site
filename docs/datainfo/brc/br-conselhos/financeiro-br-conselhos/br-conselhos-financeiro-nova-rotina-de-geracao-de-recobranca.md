---
title: BR Conselhos – Financeiro – Nova rotina de geração de recobrança
date: '2022-10-16'
description: '  Nova rotina de Geração de Cobrança'
categories:
- BR Conselhos
- BRC
- Financeiro
- Novidades
- Qualidade
- Versão 03
tags: []
slug: br-conselhos-financeiro-nova-rotina-de-geracao-de-recobranca
featured_image: ''
---

**Nova rotina de Geração de Cobrança**

**Melhoria Implementada:**

A rotina de geração de cobrança continua ocorrendo de forma configurável em relação ao tipo de contato a gerar, se vai enviar e-mail com anexo ou somente e-mail… (*Vide Financeiro/Cadastros Básicos/Tipos de Contato*).

A melhoria Implementada permite**reprocessar** o contato caso ocorra alguma pausa manual, de ocorrência ou de forma externa no funcionamento das aplicações de agendamento do sistema. **Imagem 01**

Os contatos á reprocessar ficam com o status **“Processamento Pendente”** **Imagem 02**

O agendamento ocorre de forma única, gerando um único serviço de agendamento para todos os contatos gerados. **Imagem 03**

**A nova Rotina de geração de cobrança passa por parametrização e pode estar ativa ou não em Interno/Parâmetro do módulo Financeiro:**

[![Parametrização](/images/2022/10/2021085564_166005281262f2654cd004e.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2021085564_166005281262f2654cd004e.png)

Imagem 01

[![](/images/2022/10/2021085564_166005281262f2654cd04e7.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2021085564_166005281262f2654cd04e7.png)

Imagem 02

[![](/images/2022/10/2021085564_166005281262f2654cd1004.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2021085564_166005281262f2654cd1004.png)

Imagem 03

[![](/images/2022/10/2021085564_166005281262f2654cd14e6.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2021085564_166005281262f2654cd14e6.png)

**Importante:**

**Para que os anexos tenham o devido preenchimento garantido, a versão do Windows na base do cliente, no ambiente de intalação, deve estar com a versão do sistema operacional mais atualizado, nesse cenário 64 bytes (32bytes false)Imagem 04**

**Também a dll*gsdll32.dll*deve estar presente na raiz da bin dentro das instalações do sistema.**

Imagem 04

[![](/images/2022/10/2023-07-18_08h15_48.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2023-07-18_08h15_48.png)

Imagem 05

Essa é uma *dll* que estará presente dentro da versão do Windows, nesse caso*x64.*

***Caso ela esteja com o nome gsdll.dll deve ser copiada de dentro da pasta e colada (renomeada) como gsdll32.dll***

[![](/images/2022/10/2023-07-18_08h18_01.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2023-07-18_08h18_01.png)

Imagem 05.1

[![](/images/2022/10/2023-07-18_08h18_50.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2023-07-18_08h18_50.png)

**O mesmo deve ocorrer na pasta de sistema:**

Imagem 05.2

[![](/images/2022/10/2023-07-18_08h19_40.png)](https://docs.datainfo.inf.br/wp-content/uploads/2022/10/2023-07-18_08h19_40.png)
