---
title: 'EME4 – Integração Externa – Consulta e-Doc: Melhorias'
date: '2022-06-29'
description: EME4 – Versão 05.12.00 |Lista de melhorias feitas na tela e processo
  de manifesto e-Doc EME4
categories:
- Integração Externa
tags:
- AçõesCorretivas/Melhorias
- e-Docs
- Integrações
slug: eme4-integra-ext-consulta-edoc-melhorias
featured_image: ''
---

**EME4 – Versão 05.12.00** |Lista de melhorias feitas na tela e processo de manifesto e-Doc EME4

# **Melhorias Colunas**

Integração Externa > Consulta e-Doc > Consultar e-Doc

Na coluna **e-Doc Motivo**foram feitas mudanças na descrição dos status possíveis.  Atualmente as descrições possíveis para e-Doc Motivo são:

- **RESUMO – Aguardando Manifestação do destinatário –**Status para documentos recém baixados/ ainda não foram manifestados. Nesse status é disponibilizado pelo SEFAZ um xml resumido da nota fiscal;
- **Disponível para importação –**Status para documentos que tiveram o processo de manifesto autorizado e vinculado. Nesse momento já é possível realizar importação ou download do XML completo e geração de PDF;
- **Importado via eDoc EME4 –**Status para documentos que foram importados para o sistema via e-doc;
- **Importado via Integração Externa –** Status para documentos que foram importados para o sistema por alguma outra integração ou de forma manual;
- **Cancelado SEFAZ –**Status para documentos retornados do SEFAZ já com a situação “Cancelada”;
- **Aguardando Download XML Completo –**Status para documentos onde foi feito o manifesto do destinatário e devidamente autorizado, com esta situação, o serviço de download automático fará a consulta da nota na SEFAZ e fará o download completo do XML.

![](https://docsdeveme4.notion.site/image/https%3A%2F%2Fs3-us-west-2.amazonaws.com%2Fsecure.notion-static.com%2F80bf2700-6118-409a-b94b-c7e410165d6e%2FUntitled.png?table=block&id=20241be4-72ae-4424-ad2a-7cb61138f166&spaceId=6d6d8925-a247-4445-be87-82a0c8de73df&width=1540&userId=&cache=v2)

Na coluna **e-Doc Status Evento** agora é possível visualizar a situação da última ocorrência do documento realizada. A informações vêm do retorno da SEFAZ.

![](https://docsdeveme4.notion.site/image/https%3A%2F%2Fs3-us-west-2.amazonaws.com%2Fsecure.notion-static.com%2F7437d97d-f6fd-4cfb-92d1-1bba657269cc%2FUntitled.png?table=block&id=62f7b8c5-7fad-4db3-8a8d-dda457389bc0&spaceId=6d6d8925-a247-4445-be87-82a0c8de73df&width=2000&userId=&cache=v2)

Foi criada a coluna **e-Doc Tipo Último Evento,**que exibe o tipo da último ocorrência gravada. Os status possíveis são:

- Ciência da Operação;
- Confirmação da Operação;
- Desconhecimento da Operação;
- Operação não Realizada.

![](https://docsdeveme4.notion.site/image/https%3A%2F%2Fs3-us-west-2.amazonaws.com%2Fsecure.notion-static.com%2Fb840d583-70d8-4590-b621-a0f36759a037%2FUntitled.png?table=block&id=85916445-b863-4bb3-8cdc-968535078eb7&spaceId=6d6d8925-a247-4445-be87-82a0c8de73df&width=2000&userId=&cache=v2)

Para configurações a respeito de busca de DF-e, Serviço de Manifestação Automática e Serviço de Download Automático, é necessário que seja utilizado o Middleware. Para mais informações a respeito do tema acesse a [Documentação do Middleware](/blog/totali/documentacao/totali-middleware-instalacao-configuracao-e-utilizacao-de-mensageria.md), e vá para o tópico **DF-e (e-Doc).**

![](/images/2021/03/Logo_Gest_2.png)2022063265
