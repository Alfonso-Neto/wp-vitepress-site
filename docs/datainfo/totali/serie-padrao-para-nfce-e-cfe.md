---
title: Totali Config – Série Padrão para NFC-e e CF-e
date: '2022-08-02'
description: Totali Config – Versão 6.1E e versões superiores | Implementada
  a possibilidade de definir uma série padrão para emissão de NFC-e e CF-e (SAT/MFe)
  por filial. Importante:Uma vez feita essa configuração de uma série diferente em
  uma filial, deve-se realizar a configuração da série em todas as filiais, principalmente
  no caso de filiais usarem o … Ler mais
categories:
- Totali
- Totali Config
tags:
- Série Padrão
slug: serie-padrao-para-nfce-e-cfe
featured_image: ''
---

**Totali Config – Versão 6.1E e versões superiores** | Implementada a possibilidade de definir uma série padrão para emissão de NFC-e e CF-e (SAT/MFe) por filial.

**Importante:**Uma vez feita essa configuração de uma série diferente em uma filial, deve-se realizar a configuração da série em todas as filiais, principalmente no caso de filiais usarem o Totali PoS e emissão de NFCe.

# **Configuração**

## Totali Config

Venda > Séries

Faça o cadastro das séries que serão usadas para cada modelo. Para NFC-e, use o valor 65 em [Modelo de Nota]. Para o Estado de São Paulo que utiliza o validador modelo SAT, utilize o valor “59”.

![](/images/2022/08/Cadastra-Serie.png)

Outros > Filiais > Aba > Séries Padrão

Selecione a filial desejada, defina as séries padrão para cada modelo e grave as configurações.

#

# **Utilização**

## Totali PoS

Exige as versões 15.1A r43 ou 15.1B r29.

Sem as configurações acima, o Totali PoS utilizará o padrão do sistema que usa como referência o Modelo de Nota no cadastro da série (55,65, etc) para emissão de NF-e e NFC-e.

Com as configurações acima definidas, Totali PoS utilizará as séries definidas para casa filial.

![](/images/2022/08/Venda-PoS.png)

Na retaguarda, podemos validar a série usada na operação.

![](/images/2022/08/Venda-Backoffice.png)

![](/images/2021/09/LogoGesti.png) [2022060856](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022060856)
