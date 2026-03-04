# Tratamento de Desconto NFe/Sped/Sintegra

![](lib/NewItem2637.png)

## Introdução

Criado novo tratamento para geração de NF-e, Sped e Sintegra para que quando informado desconto na parte resumo do item documento, o mesmo seja aplicado ao produto e emitido na nota com o valor liquido. Antes o valor contido na parte resumo era adicionado ao campo Desconto na pare de informações de Calculo de Imposto da Nfe.

Abaixo segue os tratamentos que o sistema já efetuava e o novo tratamento, para fazer um comparativo e verificar qual a maneirá que se adapta a necessidade do cliente.

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| Tipo Preço Unitário | Lançamento | | | Resultado | |
| Valor Produto | Desconto no Item | Desconto no Resumo | Vlr. Produto | Vlr. Desconto |
| Valor Unitário | 100,00 | 10,00 | 5,00 | 100,00 | 15,00 |
| Valor Unitário Com Desconto | 100,00 | 10,00 | 5,00 | 90,00 | 5,00 |
| Valor Unitário com Desconto/Desconto Proporcional | 100,00 | 10,00 | 5,00 | 85,00 | 0,00 |

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais.

## Como Faz?

1. 2. Geral > Geral.

- Campo Prioridade Valor Unitário.

- Selecionar a opção Valor Unitário com desconto/Desconto Proporcional.

Após isso feche e abra o sistema.

## Nota

Esta alteração não altera a forma de tributação das notas, apenas as extrações de informações (NF-e, Sped, etc).
