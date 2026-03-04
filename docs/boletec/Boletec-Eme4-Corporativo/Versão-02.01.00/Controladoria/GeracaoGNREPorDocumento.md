# Geração GNRE Por Documento

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite ter o controle da listas de preços para o padrão de documento de Remessa de Saída.

## Onde faz?

## 1.1. Acessar o menu Elementos Fundamentais > Impostos > Tributações Estaduais ICMS.

## Como faz?

1. 2. Foram implementado os parâmetros Não Possui Inscrição (Protocolo), Continuar a Destácar ICMS ST e Instituição Pública dentro do cadastro dos percentuais de substituição tributária

Será apresentada a tela:

![](images/NewItem755.png)

Tela Tributações Estaduais ICMS.

## Nota

Não Possui Inscrição (Protocolo): Quando marcado, irá habilitar os campos Continuar a Destácar ICMS ST e Instituição Pública. Este campo é necessário estár marcado para a geração da despesa pública.

Continuar a Destácar ICMS ST: Quando marcado, sistema continuará a destácar nos documentos o ICMS ST, mesmo que o estádo não possua protocolo.

Instituição Pública: Este campo será utilizado no documento de despesa pública que será gerado automaticamente pelo sistema.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais.

## Como faz?

1. 4. Nos padrões de documentos Notas de Vendas e Remessas de Saídas foi implementado a integração Despesa/Receita ICMS ST para a geração do documento de despesa pública e para a geração da receita do cliente. Esta integração será responsável pela geração do documento de despesa pública e pela geração do documento de receita diversa, se for o caso. Nestá integração deverá ser informado o tipo de documento de despesa pública e/ou tipo de documento de receita diversa.

Será apresentada a tela:

![](images/NewItem756.png)

Tela Nota Venda.

## Nota

Nestes tipos de documentos Despesa Pública e Receita Diversa deverá ser configurado o Tipo de Despesa, a Condição de Parcelamento padrão, a Conta Financeirá padrão e o Centro de Custo padrão. Caso estes campos não estejam informados nestes tipos de documentos, o sistema não conseguirá gerar o documento.

Ao gravar uma nota de venda ou remessa de saída com estás configurações realizadas cujo um dos itens possuírem ICMS ST, sistema irá gerar o documento de despesa púbica Guia GNRE e / ou documento de receita diversa para o cliente.
