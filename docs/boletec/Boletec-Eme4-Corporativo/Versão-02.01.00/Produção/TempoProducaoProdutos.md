# Tempo Produção Produtos

![](lib/NewItem2637.png)

## Introdução

Necessita que sejam adicionados no OLAP Análise de Pedidos dois novos campos, um para mostrar a quantidade de tempo em horas que o produto leva para ser produzido e o outro campo serve para mostrar o total de horas que o produto levou para ser produzido multiplicado pela quantidade do item.

Criado um campo no Parâmetro Empresa Produção chamado Calcular Tempo para Produzir Produto que indica se a empresa utiliza ou não esse novo cálculo de tempo de produção.

Também foi criado um novo campo no caso de uso Manter Produtos Produzidos chamado Tempo Estimado para Produzir que o usuário informa em minutos quanto tempo leva para ser produzido aquele produto.

Foram criados dois novos campos no Item Produto Pedido Venda e no Item Produto Ordem de Produção chamados Tempo Unitário para Produzir  e Tempo Total para Produzir. Eles servem para guardar respectivamente o tempo para se produzir em horas o produto e o tempo total de produção do item, que é tempo unitário multiplicado pela quantidade.

Foi ajustado também o OLAP Análise de Pedidos para que mostre os campos Tempo Unitário para Produzir e Tempo Total para Produzir do Item Produto Pedido Venda.

## Onde faz?

1. 1. Acessar o menu Central de Informações > Cubos de Decisão - OLAP.

## Como faz?

1. 2. Foi criado o parâmetro Calcular Tempo para Produzir Produto no Parâmetro Empresa Produção, que serve para ser indicado se a empresa utiliza esse cálculo de tempo de produção ou não.

Será apresentada a tela:

![](images/NewItem192.png)

Tela Parâmetros Empresa.

## Onde faz?

1. 3. Acessar o menu Produção > Manutenção Produtos / Serviços / Composição > Manter Produtos Produzidos.

## Como faz?

1. 4. Depois se deve configurar para os produtos o tempo que cada um gasta para ser produzido.

Será apresentada a tela:

![](images/NewItem193.png)

Tela Manter Produtos Produzidos.

## Nota

Agora, ao registrar um item produto de Pedido de Venda e um item produto de Ordem de Produção, o sistema fará o cálculo no item produto da quantidade de horas que levará o produto a ser produzido.

Verificar que o OLAP agora mostra os dados do Item Produto Pedido Venda referentes à quantidade de tempo que levará para ser produzido o item.

[Clique aqui para download do OLAP](http://www.multsistemas.com.br/boletec/Download/OLAPAnalisePedidos.rar)

## Nota

Favor atualizar backup da pasta antes de atualizar relatório.
