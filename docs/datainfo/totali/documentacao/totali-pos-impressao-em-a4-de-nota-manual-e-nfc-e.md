---
title: Totali PoS – Impressão em A4 de Nota Manual e NFC-e
date: '2023-05-26'
description: Totali PoS – A partir das versões 15.1B r50 e 15.2  Possibilita
  fazer impressões ou gerar arquivos PDF para operações de Nota Manual e NFC-e.
categories:
- Documentação
- Totali
- Totali PoS
tags: []
slug: totali-pos-impressao-em-a4-de-nota-manual-e-nfc-e
featured_image: ''
---

**Totali PoS – A partir das versões 15.1B r50 e 15.2**

Possibilita fazer impressões ou gerar arquivos PDF para operações de Nota Manual e NFC-e.

# **Configuração**

## Totali PoS

Acessar as [Configurações de Ambiente] do Totali PoS através do função 891. Pode-se digitar diretamente na tela inicial ou acessar [F5 Funções > F8  Outros] e navegar até a opção 891.

![](/images/2023/05/891.png)

Navegar até a página de configuração de impressão A4 através das teclas [PgDn] no teclado ou diretamente na tela, habilitar a funcionalidade, informar o nome da impressora instalada exatamente como descrita no Windows, informar usuário e senha e clicar em [Confirma].

![](/images/2023/05/Habilita-Impressao-A4.png)

![](/images/2023/05/Impressoras-Windows-1.png)

## Importante:

O leiaute de impressão pode ser a versão padrão já incorporada ou pode ser personalizada. Nos casos de personalização, deverá ser inserido o parâmetro abaixo no arquivo [TotallWSLocal.ini]

[Sefaz]
tpAmb=1
# Formato Personalizado A4 NFCe
FileNameReportNFCe=nomedoarquivo.fr3
FileNameReportNM=nomedoarquivo.fr3

# ==============================

# **Utilização**

## Totali PoS

Com a funcionalidade habilitada, ao finalizar uma operação de NFC-E ou Nota Manual, será gerada a nota em tela para impressão ou gravação em formato PDF. O Leiaute será padrão  ou personalizado. No caso de personalização, o mesmo deverá ser requisitado à Totali Sistemas e implantado pela Consultoria de Serviços por ser necessária uma configuração técnica.

Ao fazer a emissão de uma NFC-E ou Nota Manual, serão apresentados em tela os formatos abaixo, sendo esse o formato padrão do sistema.

![](/images/2023/05/NFC-e-A4.png)

![](/images/2023/05/Nota-Manual-A4.png)

![](/images/2021/09/LogoGesti.png) [2023026792](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023026792)
