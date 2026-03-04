# Retorno Cobrança

![](lib/NewItem2637.png)

## Introdução

Implementado parâmetro Custódia Cheque para Conferencia, Devolução e Compensação dos cheque em remessa de retorno.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Relacionamentos > Bancos.

## Como Faz?

1. 2. Para que a implementação funcione corretamente, antes de qualquer etapa, deve-se ir até o cadastro de bancos, efetuar qualquer alteração e confirmar o banco. Com está confirmação será publicado as novas variáveis utilizadas para o retorno de custodia de cheque.

Será apresentada a tela:

![](images/NewItem871.png)

Tela Bancos.

## Onde Faz?

1. 3. Acessar o menu Financeiro > Operações Bancárias > Cobrança Bancária > Receber Retorno.

## Como Faz?

1. 4. Para retornar uma remessa custódia de cheque, basta inserir um Recebimento de Retorno ligando o parâmetro Custódia Cheque, com este parâmetro ligado irá habilitar o campo Tipo Retorno.

Será apresentada a tela:

![](images/NewItem872.png)

Tela Recebimento Retornos.

## Nota

Conferência – Com está opção marcada deve-se selecionar um tipos de documento mostrado na tela para uso interno e serão gravados logs dos cheque que não retornaram porém ainda estão em custódia para o banco do retorno.

Compensação - Com está opção marcada deve-se selecionar o tipo de documento mostrado na tela, pois será gerado um Documento Tesouraria para baixar os Cheques da remessa e serão gravados os logs do processo.

Devolução – Com está opção marcada deve-se selecionar os dois tipos de documentos mostrados na tela, pois será gerado um Documento Tesouraria para baixar os Cheques da remessa e outro Documento Tesouraria de Estorno para trocar a alínea do cheque de acordo com o retorno do Código de Devolução. Após a criação dos documentos serão gravados os logs do processo.
