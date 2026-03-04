---
title: Relatórios e Indicadores – Relatórios – Geração de QR Code
date: '2019-02-01'
description: EME4 – Versão 04.02.00 | Geração de QR Code nos relatórios.
categories:
- EME4 Relatórios e Indicadores
tags:
- QRCode
slug: relatorios-e-indicadores-relatorios-geracao-de-qr-code
featured_image: ''
---

**EME4 – Versão 04.02.00**| Geração de **QR Code** nos relatórios.

# **Utilização**

O método [ ***GerarQRCode***] em [**MTMSuporteX** ] recebe como parâmetro as seguintes informações:

**Width (integer):** largura da imagem;

**Height (Integer):** altura da imagem;

**Correction_Level (Integer):** nível de correção de erros que permite a recuperação de dados ausentes ou mal interpretados.

Há quatro níveis possíveis:

- **L –** Recupera 7% (padrão);
- **M –** Recupera 15%;
- **Q –** Recupera 25%;
- **H –** Recupera 30%.

Na chamada do método deve ser 0, 1, 2 ou 3 (cada número correspondendo, respectivamente, aos níveis L, M, Q e H).

**Texto (String):** conjunto de caracteres alfanuméricos que serão lidos e transformados no código QR;

**Caminho (String):** caminho do diretório onde a imagem será salva;

| Se o caminho não for informado a imagem será salva na pasta temporária do Windows.

**NmArquivo (String):** Nome da imagem a ser gerada.

| Se o nome do arquivo não for informado, o nome da imagem será definido como “QRCode”.

O QR Code foi atribuído ao relatório abaixo.

Ao consultar o QR Code na Internet foi possível obter sua informação.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/02/1-1.png)

![](/images/2019/02/IMG_3495-709x1024.jpg)
