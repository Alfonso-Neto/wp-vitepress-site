# Consistir Parâmetro Tributação Clientes

![](lib/NewItem2637.png)

## Introdução

Implementada consistência que ao salvar um parâmetro tributação cliente o sistema verifique se o campo Contribuinte de ICMS ou Consumidor final foi marcado. Caso nenhum for marcado, apresentará uma mensagem para usuário alertando o mesmo, e questionando se deseja continuar, se sim gravar a informação, se não, manter a tela aberta para poder corrigir a informação.

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como faz?

1. 2. Foi implementado o parâmetro Consistir Contrib. ICMS/ Consum. Final Trib. Cli. com as opções Informar, Bloquear e Nenhum.

- Informa: Solicita ao usuário confirmação se deseja realmente confirmar o parâmetro tributação sem informar os parâmetros.

- Bloquear: Obriga o usuário a informar um dos parâmetros.

- Nenhum: Não efetua consistência.

Será apresentada a tela:

![](images/NewItem782.png)

Tela Parâmetros Empresa.

## Nota

Ao confirmar um Parâmetro Tributação do Cliente, caso os campos Contribuinte de ICMS e Consumidor Final não estiverem preenchidos, de acordo com a configuração do parâmetro acima será apresentada uma consistência ao usuário.
