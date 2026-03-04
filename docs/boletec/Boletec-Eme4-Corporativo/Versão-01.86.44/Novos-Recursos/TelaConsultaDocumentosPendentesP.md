# Tela Consulta Documentos Pendentes PAF

![](lib/NewItem2637.png)

## Introdução

Criado um novo caso de uso para facilitar a identificação de documentos que foram enviados do MPDV para o M3 que ainda não foram importados.

Este caso de uso irá apresentar tanto os cupons que ainda não foram processados quanto os erros referente a importação.

Com este caso de uso, não é necessário acessar os arquivos de log de importação, que se localizam dentro da pasta C da instalação do M3.

Este novo caso de uso estárá disponível para clientes que utilizam os módulos de Automação Comercial, não sendo necessária configuração para que o mesmo fique disponível.

## Nota

Este caso de uso somente irá funcionar caso seja utilizada a integração de forma direta com a retaguarda. Esta configuração é efetuada no MPDVInt.

## Onde Faz?

1. 1. Acessar o menu Automação Comercial > Consultar Documentos Pendentes PAF.

## Como Faz?

1. 2. O caso de uso se divide em duas abas:

- Consulta Log de Erros: Ira apresentar o log por estáção do MPDV, informando o método que apresentou problema e qual a mensagem de erro na integração.

Será apresentada a tela:

![](images/liblib21Consulta%20Log1.png)

Tela Consultar Documentos Pendentes PAF.

- Consulta Documentos Pendentes: Neste será apresentado todos os documentos - Cupom Fiscal, Notas Fiscais Vendas e Remessas - que ainda não foram processados pela retaguarda.

Será apresentada a tela:

![](images/liblib21ConsultaCupom1.png)

Tela Consultar Documentos Pendentes PAF.
