---
title: Totali PoS – Configurando Leitor MS7820 HONEYWELL
date: '2022-06-15'
description: Totali PoS – Versão 15.1B r24 | Configurando a conversão da conexão
  USB para porta COM Virtual. Essa conversão permite uma leitura mais rápida e precisa
  dos códigos de barras quando feito através do modelo MS7820 da Honeywell.
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Leitor MS7820 HONEYWELL
slug: totali-pos-configurando-leitor-ms7820-honeywell
featured_image: ''
---

**Totali PoS – Versão 15.1B r24** | Configurando a conversão da conexão USB para porta COM Virtual. Essa conversão permite uma leitura mais rápida e precisa dos códigos de barras quando feito através do modelo MS7820 da Honeywell.

# **Configuração**

## **Instalação do driver**

Esse procedimento é necessário para fazer a conversão da entrada USB a para porta COM Virtual. Faça o download do arquivo do driver utilizando o link abaixo:

https://docs.datainfo.inf.br/wp-content/uploads/2022/06/HSM-USB-Serial-Driver-version-3.5.30-1.zip

## **Habilitando a porta COM**

Para habilitar a porta é necessário fazer a leitura do código de barras abaixo, contido no documento abaixo. Fazer o download utilizando o link disponibilizado abaixo e imprimir para fazer a leitura.

https://docs.datainfo.inf.br/wp-content/uploads/2022/06/USB-Serial-Emulation-Codes.zip

![](/images/2022/06/Habilita-porta-COM.png)

## **Configuração forçar porta COM**

Após a leitura do código de barras acima, o driver ficará com indicação de erro. Para corrigir, fazer a configuração abaixo para disponibilizar a porta COM para o leitor.

- Abrir o Gerenciador de Dispositivos e acessar [Portas (COM e LPT)]

![](/images/2022/06/Portas.png)

- - Acessar as Propriedades do driver, acessar a aba [Configurações da Porta ], ir em [Avançado] e definir o Número da porta COM.

![](/images/2022/06/Config_porta-Avancado.png)

![](/images/2022/06/Numero-da-porta.png)

- Acessar novamente as Propriedades do driver, ir para a aba [Eventos] e copiar o valor destacado no campo [Informações] para usar na configuração da aba [Force COM port]

![](/images/2022/06/Propriedades-Eventos.png)

- Acessar a aba [Force COM port] e inserir os dados nos campos [PID] e [COM port]

![](/images/2022/06/Propriedades-Force-COM-port.png)

## **Totali PoS**

Acessar Configurações de Ambiente (Função 891) e habilitar as opções [Utiliza Leitor Serial] e [Utiliza Fila?], criada para possibilitar o acúmulo dos códigos de barras lidos para posterior inserção na operação de venda. Configurar parâmetros conforme imagem abaixo.

![](/images/2022/06/Utliza-serial-e-fila.png)

![](/images/2021/09/LogoGesti.png) [2022021110](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022021110)
