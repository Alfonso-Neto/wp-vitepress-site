# Melhoria no caso de uso Importar Nota Fiscal Eletrônica (Compra)

![](lib/NewItem2637.png)

## Introdução

Alterado o tratamento de mensagens de erros, para que seja criado em uma única importação os problemas dos produtos.

No tratamento anterior existente, a cada erro encontrado - exemplo código não encontrado - o sistema para a importação, exigindo que o usuário fizesse a alteração e importasse novamente. Se outro item possuísse alguma inconsistência, novamente era interrompida a importação, e assim sucessivamente, até que não houvessem problemas e a nota fosse importada.

Com o novo tratamento, o processo de importação não é interrompido no primeiro erro, passando por todos os produtos e exibindo os problemas encontrado no final do processamento do documento. Destá maneirá, o usuário poderá efetuar todas as alterações de uma única vez, agilizando o processo de importação do documento.

Exemplo de como será gerado a informação das inconsistências.

## Documento : 31056 Arquivo: NFe42141063672780040782550010000310561000450229.xml

ERRO: Código Alternativo 8266 não encontrado para á Filial emissora do Documento!

ERRO: Código Alternativo 7891150020672 não encontrado para á Filial emissora do Documento!

ERRO: Código Alternativo 7891022617009 não encontrado para á Filial emissora do Documento!

ERRO: Código Alternativo 7896098900109 não encontrado para á Filial emissora do Documento!

ERRO: Código Alternativo 7891021006934 não encontrado para á Filial emissora do Documento!

ERRO: NF-e de compra não foi importada.
