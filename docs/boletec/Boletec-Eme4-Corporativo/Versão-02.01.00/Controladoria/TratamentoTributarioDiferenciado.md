# Tratamento Tributário Diferenciado

![](lib/NewItem2637.png)

## Introdução

Necessita configurar quais serão os CSTs de ICMS, IPI e COFINS que serão alterados quando houver a utilização do desconto TTD.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Impostos > Tratamentos Tributários .Diferenciados TTD

## Como faz?

1. 2. Foi criado novo caso de uso chamado Tratamentos Tributários Diferenciados TTD. Nele o usuário cadastra todos os TTDs que serão utilizados pelos clientes. Nos TTDs são informados quais CSTs serão alterados e quais serão os CSTs Destinos na tributação. É configurado também a data de vigência do mesmo, e se o desconto será aplicado no item ou no documento

Será apresentada a tela:

![](images/NewItem203.png)

Tratamentos Tributários Diferenciados TTD.

## Onde faz?

1. 3. Acessar o menu Elementos Fundamentais > Relacionamentos > Clientes.

## Como faz?

1. 4. Foi criada uma nova aba nos Parâmetros Tributação do cadastro do Cliente chamada Tratamentos Tributários Diferenciados. Nessa aba são vinculados todos os TTDs que serão utilizados nas vendas para o cliente. Além do vínculo com o TTD, o usuário informa se o TTD será considerado como padrão para o cliente, fazendo com que ao selecionar o cliente nos documentos, o sistema já informe o TTD padrão caso tenha.

Será apresentada a tela:

![](images/NewItem204.png)

Tela Clientes.

## Onde faz?

1. 5. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais.

## Como faz?

1. 6. Nos Tipos de Documento de Notas Fiscais de Venda, Pedidos de Venda, Cotação de Venda e Devolução de Venda foi implementado um parâmetro chamado Utiliza TTD que indica se tipo de documento utiliza o TTD.

Será apresentada a tela:

![](images/NewItem472.png)

Tela Nota Venda Tipo de Documento.

## Nota

Caso esse parâmetro esteja marcado, aparecerá na tela de Registrar o documento um campo novo chamado TTD Cliente. Esse campo mostra todos os TTDs cadastrados para o cliente selecionado no documento, dependendo se está vigente ou não. Nele é selecionado o TTD que o usuário deseja utilizar nestá venda.

Caso o TTD seja por documento, o desconto será aplicado no documento e aparecerá uma conta financeirá nova com o valor do TTD como débito.

Caso o TTD seja por item, o desconto será aplicado no item e o valor será colocado no campo Desconto TTD no cadastro do item.
