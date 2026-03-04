# Especificação de Integração Qualidade Laudos e Quaidade Laudo Itens Documento

![](lib/NewItem2637.png)

## Introdução

Nestá especificação serão detalhadas as configurações para utilização da Integração Qualidade que o M3 dispõe nos documentos de Recebimento Físico, Entrada de Produção, Ordem de Produção, Devolução Cliente, Remessa Entrada e Retorno Saída.

A Integração de Qualidade efetua a geração e alteração de Laudos de Inspeção automaticamente a partir dos itens documento.

## Onde faz?

Acessar o menu Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção.

## Como faz?

Para utilização da Integração de Qualidade, deve-se primeirámente configurar a Integração de Qualidade.

Será apresentada a tela:

![](images/libNewItem221.png)

Tela Ordem Produção.

## Onde faz?

Acessar o menu Elementos Fundamentais > Tipos de Documentos > Produção > Ordem de Produção.

## Como faz?

Após ligar a Integração desejada, deve-se configurar a Parte da Parte Qualidade Item na configuração da Parte Item Produto no Tipo de Documento.

Será apresentada a tela:

![](images/libNewItem222.png)

Tela Ordem Produção.

## Nota

O parâmetro Gerar Laudo da parte Qualidade Item mostrada acima tem as seguintes opções: Informado ou Tipo de Laudo Ativo.

## Onde faz?

Acessar o menu Produção > Ordem de Produção > Registrar Ordem Produção.

## Como faz?

Quando o caso de uso Gerar Laudo for Informado, na parte Qualidade apresentada no item do documento, o parâmetro Gerar Laudo estárá habilitado, que é utilizado para configurar a Integração de Qualidade o item irá gerar algum Laudo de Inspeção automaticamente.

Será apresentada a tela:

![](images/libNewItem223224.png)

Tela Ordem Produção.

## Nota

Quando o caso de uso Gerar Laudo da parte Qualidade Item do Tipo de Documento for Tipo de Laudo Ativo, na parte Qualidade mostrada no item do documento não estárá habilitado o parâmetro também chamado Gerar Laudo, ou seja, será gerado um Laudo de Inspeção automaticamente na Integração de Qualidade se o produto do item documento contiver um Tipo Laudo ativo configurado.

## Onde faz?

Acessar o menu Qualidade > Configurações > Registrar Tipos de Laudo.

## Como faz?

Configurar o Tipo de Laudo por produtos.

Será apresentada a tela:

![](images/libNewItem224.png)

Tela Registrar Tipos de Laudo.

## Nota

O Laudo de Inspeção gerado será vinculado automaticamente ao campo Laudo de inspeção da parte Qualidade do item independente da configuração do Gerar Laudo desde que o laudo seja gerado na integração.

## Onde faz?

Acessar o menu Produção > Ordem de Produção > Registrar Ordem Produção.

## Como faz?

Ligar o parâmetro Gerar Laudo, ao confirmar o documento, durante a Integração de Qualidade será gerado um novo laudo para este item documento.

Será apresentada a tela:

![](images/libNewItem223.png)

Tela Ordem Produção.

## Onde faz?

Acessar o menu Qualidade > Registrar Laudo de Inspeção.

## Como faz?

Após confirmar o documento durante a Integração de Qualidade vai ser gerado um novo laudo para o mesmo.

Será apresentada a tela:

![](images/libNewItem226.png)

Tela Registrar Laudo de Inspeção.

## Nota

No caso do produto do item do documento for alterado, na Integração Qualidade o laudo gerado anteriormente será excluído e um novo laudo será gerado.

No caso de alteração de quantidade do item do documento, na Integração Qualidade o laudo gerado anteriormente sofrerá alteração da sua quantidade.

No caso de limpar ou alterar manualmente o Laudo de Inspeção, sempre gerará um novo Laudo e o vinculará a OP na Integração de Qualidade, e quando o Gerar Laudo estiver desligado sempre estárá em branco o Laudo de Inspeção.

No caso de exclusão do documento, os laudos vinculados aos itens serão excluídos.

No caso de cancelamento do documento, os laudos dos itens sofrerão alteração de situação para Cancelado.

Vincular Laudo Inspeção na Baixa de Itens da OP e Baixar OP apenas com Laudos de Inspeção encerrados

## Onde faz?

Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa.

## Como faz?

Especificamente para documentos de Ordem de Produção, foi criado o parâmetro Vincula Laudo a Item da Ordem na Baixa.

Será apresentada a tela:

![](images/libNewItem227.png)

Tela Parâmetros Empresa.

## Onde faz?

Acessar o menu Produção > Ordem de Produção > Baixar Itens Ordem de Produção.

## Como faz?

Quando o parâmetro acima estiver ligado, em Baixar Itens Ordem de Produção será apresentada ao usuário a guia Qualidade que é a mesma parte Qualidade do item documento dos itens da produção.

Será apresentada a tela:

![](images/libNewItem228.png)

Tela Baixar Itens Ordem Produção.

## Nota

Na guia mostrada acima, o usuário poderá alterar o Laudo de Inspeção ou apenas limpar para que a integração gere um novo e exclua o antigo.

## Nota

A Ordem de Produção somente poderá ser baixada no caso dos Laudos de Inspeção estárem Encerrados, caso contrário será apresentado ao usuário uma consistência.
