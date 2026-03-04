# Consistência Desconto Máximo Linha Item

![](lib/NewItem2637.png)

1662 / 880

Introdução

Foi acrescentado uma validação de desconto máximo no cadastro do produto ou no representante, fora a configuração padrão das alçadas comerciais, sendo validado para a cotação de venda e pedido de venda.

Primeiros passos

Nestá seção, estárão os passos para a configuração e utilização do desconto máximo por item, com o software M3 Corporativo.

![](images/NewItem2384.png) Como pré-requisito, está ação não substituí as alçadas comerciais. Para que seja possível a sua utilização, as alçadas comerciais para o desconto foram desativadas.

## Tipo de Documento - Cotação de Venda / Pedido de Venda

Caminho da Tela: Elementos Fundamentais > Tipos de Documentos > Vendas > Cotações de Vendas ou Pedidos Vendas

Como Configurar: A configuração é similar para o pedido de venda e cotação de venda. Deve ser configurado o campo Validar Bloqueio Desconto Máximo que terá o seguinte comportamento:

❖Consistir: Quando o parâmetro estiver configurado como Consistir, ao confirmar o item produto e o percentual de desconto for maior que o permitido não será permitido a confirmação do item.

❖Avisar: Quando o parâmetro citado estiver configurado como Avisar, somente será emitido aviso ao usuário solicitando se deseja realmente confirmar ou não o item.

❖Nenhum: Quando o parâmetro citado estiver configurado como Nenhum, a ação de verificação de bloqueio está desligada.

![](images/NewItem2465.png)

## Formas de Bloqueio de Desconto Máximo - Representante

Caminho da Tela: Elementos Fundamentais > Relacionamentos > Representantes

Como Configurar: O percentual de desconto máximo deve ser informado conforme ilustrado na imagem abaixo. Este desconto será o prioritário.

![](images/NewItem2466.png)

## Formas de Bloqueio de Desconto Máximo - Produto

Caminho da Tela: Elementos Fundamentais > Produtos > Famílias Produtos

Como Configurar: Acesse a opção Produtos - Produtos Assunto - Produto Vendas - Outros Dados e defina o percentual de desconto máximo deve ser informado conforme ilustrado na imagem abaixo.

![](images/NewItem2467.png)

## Funcionamento na Prática

Caminho da Tela: Vendas - Cotação de Vendas - Registrar Cotação de Vendas ou Vendas - Pedidos Vendas - Registrar Pedidos Vendas

Como Configurar: Lista das mensagens apresentadas durante as validações de desconto, conforme segue:

![](images/NewItem2468.png)

Opção de aviso, validando o representante

![](images/NewItem2470.png)

Opção de aviso, validando o produto

![](images/NewItem2471.png)

Opção de consistir, validando o representante

![](images/NewItem2472.png)

Opção de consistir, validando o produto

![](images/NewItem2384.png) A consistência ocorre durante a digitação ou alteração da linha do item. O percentual de desconto (item) analisado, será a soma do percentual de desconto do item com o percentual desconto produto do Documento Pedido/Cotação.
