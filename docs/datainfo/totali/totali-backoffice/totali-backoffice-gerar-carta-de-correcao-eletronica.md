---
title: Totali Backoffice – Gerar Carta de Correção Eletrônica
date: '2022-07-15'
description: Carta de Correção de Nota Fiscal Eletrônica De acordo com a Cláusula
  14-A do Ajuste SINIEF nº 07/05, celebrado entre o Conselho Nacional de Política
  Fazendária (Confaz) e a Secretaria da Receita Federal do Brasil, não podem ser corrigidos
  por carta de correção os campos relacionados às variáveis que determinam o valor
  do imposto nem impliquem … Ler mais
categories:
- Totali Backoffice
tags:
- Carta de Correção Eletrônica
- Receita Federal
slug: totali-backoffice-gerar-carta-de-correcao-eletronica
featured_image: ''
---

# Carta de Correção de Nota Fiscal Eletrônica

De acordo com a Cláusula 14-A do [Ajuste SINIEF nº 07/05](https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ007_05), celebrado entre o Conselho Nacional de Política Fazendária (Confaz) e a Secretaria da Receita Federal do Brasil, não podem ser corrigidos por carta de correção os campos relacionados às variáveis que determinam o valor do imposto nem impliquem mudança do remetente ou do destinatário ou da data de emissão ou de saída.

Na mesma cláusula 14-A desse Ajuste SINIEF está expressa **a impossibilidade de uso de carta de correção eletrônica (CC-e) para retificar campos que são apropriados pela DUE**, ou seja, que migram da NFe para a ficha “Detalhamento do Item” na DU-E

Informações completas e atualizadas, **[CLIQUE AQUI](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/exportacao-portal-unico/elaboracao-da-due/carta-de-correcao-de-nota-fiscal-eletronica)**.

# **Utilização**

Principal > Vendas/Títulos > Manutenção > Guia – Carta de Correção Eletrônica

Para gerar uma carta de correção, acesse a tela indica no caminho acima, localize a nota emitida, navegue até a Guia indicada, clique no ícone apropriado e insira as informações desejadas.

![](/images/2022/07/Tela-CC01.png)

Na janela abaixo, insira as informações que deseja corrigir e clique em [OK] para gerar a carta de correção eletrônica. A carta só será gravada no banco de dados caso seja transmitida e aceita pela Receita Federal.

![](/images/2022/07/Tela-CC02.png)

Se a carta de correção for gerada com êxito, as informações serão gravadas no banco de dados, inclusive o número de Protocolo da SEFAZ:

![](/images/2022/07/Tela-CC03.png)

Após a carta de correção ser gerada e gravada no banco de dados, pode-se fazer a impressão da mesma, clicando no botão apropriado. A impressão será enviada para a impressora configurada dentro do WSMiddleware. Para configurar uma impressora, acesse a documentação **[aqui](/blog/totali/documentacao/totali-middleware-instalacao-configuracao-e-utilizacao-de-mensageria.md)**.

![](/images/2022/07/Tela-CC04.png)

Caso deseje apenas gerar um arquivo pdf da Carta de Correção, clique no botão apropriado e em seguida, acesse a pasta específica, onde o arquivo será armazenado após a geração. Pasta configurada por padrão: C:\TotallMiddleware\Docs

![](/images/2022/07/Tela-CC05.png)

![](/images/2021/09/LogoGesti.png) [202109/0806](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2021090806)
