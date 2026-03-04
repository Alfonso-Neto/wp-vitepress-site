# Conferência por Lote na Notas Vendas

![](lib/NewItem2637.png)

Conferência por Lote na Notas Vendas

Implementado no sistema a possibilidade de fazer conferência de produtos por lotes, utilizando o código de barras. No momento que é carregado os itens do pedido para nota Fiscal, sistema buscará os lotes que irão vencer primeiro.

Configurações

Caminho da Tela: Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais

Criado o parâmetro [ Utiliza Conferência por Lote ]  com as seguintes opções

|  |  |
| --- | --- |
| Não Utiliza | Nada ocorre |
| Conferência Manual | Será habilitado abaixo do item o detalhe com os lotes transportados do pedido e o campo quantidade conferida ficará disponível para o usuário efetuar a alteração. |
| Conferência por Leitor | Será habilitado abaixo do item o detalhe com os lotes transportados do pedido e o campo quantidade conferida será alimentada apenas quando o for feita a leitura do código de barras do produto. |

![](images/TpDoctoNFVendaConferencia.png)

Caso será utilizado a conferência através do Leitor será necessário marcar o parâmetro abaixo no mesmo tipo de documento.

![](images/TpDoctoVendaUtilizaLeitor.png)

Configurações Leitor Código de Barras

Caminho da Tela: Elementos Fundamentais > Configurações Gerais > Layout Código de Barras

É necessário que o layout de código de barras possua os campos conforme configuração abaixo:

![](images/NewItem2601.png)

![](images/11nota.jpg) Um fator importante a ser exposto é que como o Código do Lote é um texto e não campo inteiro, deve ser configurado os lotes em um determinado tamanho já com zeros a esquerda, caso contrário se informado o código de barras na digitação rápida com zeros a esquerda (para o campo Lote) e não estár previamente configurado seu código na mesma configuração, o lote não será encontrado.

Exemplo de acordo com layout em que o Lote contém 8 posições e um Lote existente com código 28659:Na digitação rápida ao ser utilizado o código de lote 00028659, não encontrará tal lote para o código do produto também do código de barras.

Utilização

Caminho da Tela: Vendas > Notas Fiscais Venda > Registrar Notas Fiscais

Ao carregar os itens de pedido de venda, será apresentado abaixo de cada item um detail com o lote mais antigo encontrado, caso não tenha quantidade suficiente,  irá trazer vários lotes seguindo a mesma regra do mais antigo, até completar a quantidade do pedido.

![](images/NewItem2603.png)

Será possível alterar o lote sugerido pelo sistema, nestá caso será marcar o flag “Manual”, registrando assim que este lote foi alterado manualmente pelo usuário. A Qdade. Solicitada da tabela Conferência Lotes conterá o saldo disponível para a quantidade do item documento de acordo com a unidade do item, ou seja, unidade de vendas.

Ao ser trocado o Lote somente serão filtrados Lotes ainda não incluídos para o mesmo item, a quantidade solicitada será refeita se o saldo do Lote for menor ao anterior utilizado, caso contrário mantem a quantidade.

A Qdade. Solicitada,  [ Saldo disponível ] do Lote será checada na confirmação do documento [ Digitação  Confirmado ], pois o documento pode ter estádo como rascunho a algum tempo e o saldo já não ser mais verdadeiro.

Ao final, ao confirmar a nota, o sistema irá realizar uma consistência, somente deixando gravar a nota caso todos os itens estejam conferidos com as quantidades solicitadas e se toda a quantidade do item estár atendido pelo saldo dos lotes de conferência. Após a confirmação da nota fiscal sistema irá gerar o XML de complemento, respeitando a nova tabela. Neste XML será enviado os números dos lotes, separadas por “/”, assim como já é atualmente. Para isto, precisa que o formato de complemento de Nf-e possua a geração dessas informações.
