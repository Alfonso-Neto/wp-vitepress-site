# Digitação de Nota Compra sem Data Entrada

![](lib/NewItem2637.png)

8212 / 8211

Introdução

O M3 Corporativo permite a digitação de entrada de notas Compra e Remessa, sem que haja as integrações entre os módulos.

Configuração

Nestá seção, estárão os passos necessários para utilização deste novo recurso, com o software M3 Corporativo.

As configurações exigidas serão: Configuração Tipo do Documento.

## Configuração Tipo do Documento

Caminho da Tela: Elementos Fundamentais > Tipos de Documento > Compras > Notas Fiscais

Como Configurar: Foi criado um conjunto de parâmetros que permite confirmar documentos sem data de entrada e assim controlar o fluxo das integrações deste documento.

Para que o sistema permita documentos sem que critique a falta da data de entrada, habilite o parâmetro "Não Obrigada Data Entrada".

![](images/NewItem2816.jpg) Nota(s):

Este recurso está disponível também nos tipos de documento: NF Complementar Compras, Remessa Entrada e Remessa Retorno Saída.

![](images/NewItem2488.png)

Para controlar as integrações que faram o controle através da data de entrada do documento, habilite o parâmetro "Integrar Somente Com Data Entrada".

![](images/NewItem2815.jpg) Nota(s):

A configuração deve ser feita por integração individualmente.

![](images/NewItem2489.png)

Funcionamento

Com o primeiro parâmetro habilitado, o sistema irá permitir a gravação do documento fiscal, sem a informação da data de entrada informada.

![](images/NewItem2490.png)

![](images/NewItem2814.jpg) Nota(s):

Caso não esteja habilitado o parâmetro, o M3 Corporativo irá consistir através de uma mensagem de alerta solicitando a informação da data de entrada.

Com o segundo parâmetro habilitado, a integração ocorrerá à partir da data de entrada informada.

![](images/NewItem2491.png)
