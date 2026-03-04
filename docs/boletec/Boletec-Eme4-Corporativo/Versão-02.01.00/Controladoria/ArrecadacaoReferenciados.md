# Arrecadação Referenciados

![](lib/NewItem2637.png)

## Introdução

Foi implementado a rotina que inclui o registro na aba Arrecadação Referenciados automaticamente ao confirmar o documento de Remessa de Saída.

## Onde faz?

1. 1. Acessar o menu Remessas > Registrar Notas Remessa.

## Como faz?

1. 2. A rotina obedece as seguintes regras:

- Somente irá ser gerado o registro ao confirmar o documento.

- Só será gerado o registro automaticamente se o documento tiver valor de imposto ICMS Retido e não tiver nenhum registro na aba Arrecadação      Referenciados.

- Ao editar um documento e alterar o valor do ICMS Retido, o sistema não refará o valor do registro da aba Arrecadação Referenciados .

Será apresentada a tela:

![](images/NewItem125.png)

Nota Remessa de Saída.
