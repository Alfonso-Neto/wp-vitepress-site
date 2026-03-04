# Opção de Não Calcular Estoque Para as Integrações

![](lib/NewItem2637.png)

-

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais.

## Como faz?

1. 2. Foi criado o parâmetro Considera Configuração CFOP nas configurações do tipo de documento.

Será apresentada a tela:

![](images/NewItem409.png)

Tela Nota Venda Tipo de Documento.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais.

## Como faz?

1. 4. Foi habilitado também para configuração do usuário o parâmetro Não Atualiza Estoque nos códigos fiscais de operação.

Será apresentada a tela:

![](images/NewItem179.png)

Tela Códigos Fiscais Operações.

## Nota

No momento da integração de documentos de venda ou compra, será verificado nas configurações do tipo de documento se o documento integrado Considera Configuração CFOP. Caso o mesmo esteja ligado, serão verificadas as CFOP’s dos itens e caso estes estejam com o parâmetro Não Atualiza Estoque ligado não será efetuado entrada ou saída de estoque.
