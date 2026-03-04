# Importação Nota Fiscal Simpliss

![](lib/NewItem2637.png)

## Introdução

Implementado tratamento específico para permitir que o cliente e o documento sejam importados a partir de uma mesma linha. Os arquivos podem ser importados como Documentos de Receita ou Notas Fiscais de Venda, de acordo com a definição do usuário na configuração da importação.

Implementado método agendamento específico para importação, para que ela possa ser agendada e seja executada automaticamente onde deve ser selecionado o método Importar arquivos Layout Especializado da família ExecImpMtVendors, informando o caminho da pasta onde serão colocados os arquivos, o Tipo Extenso e o Layout LayoutImpNFSimpliss.

## Onde Faz?

1. 1. Acessar o menu Integração Externar > Integração Padrão > Códigos Serviços Externos.

## Como Faz?

1. 2. Para possibilitar a importação dos serviços dos hotéis para uma base única foi implementado um caso que liga os códigos dos serviços em cada uma das filiais para o serviço papel vendas do M3.

Será apresentada a tela:

![](images/NewItem956.png)

Tela Códigos Serviços Externos.

## Onde Faz?

1. 3. Acessar o menu Integração Externar > Integração Padrão > Tipos de Operação.

## Como Faz?

1. 4. É necessário cadastrar um Tipo de Operação com o código fixo 99 e o Tipo de Movimentação Nota Fiscal de Venda ou Receita Diversa.

Será apresentada a tela:

![](images/NewItem957.png)

Tela Tipos de Operação.

## Onde Faz?

1. 5. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Vendas > Notas Fiscais.

## Como Faz?

1. 6. As liquidações devem possuir uma conta padrão definida e a parte parcelamento não deve ser marcada.

Será apresentada a tela:

![](images/NewItem958.png)

Nota Venda.

## Onde Faz?

1. 7. Acessar o menu Central de Informações > Agendar Tarefas.

## Como Faz?

1. 8. Já o caso de uso de importações pode ser feito pela rotina padrão ou por meio de uma tarefa agendada.

Será apresentada a tela:

![](images/NewItem959.png)

Tela Tarefas Agendadas.

## Onde Faz?

1. 9. Acessar o menu Integração Externa > Integração Padrão > Importações.

## Como Faz?

1. 10. Importação manual de um arquivo de integração utilizando o Layout Importação Notas Fiscais Simpliss que estárá disponível para seleção quando os módulos de customização estiverem publicados.

Será apresentada a tela:

![](images/NewItem960.png)

Tela Importações.
