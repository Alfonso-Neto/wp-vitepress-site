# Geração de registros C490, C491 e C495

![](lib/NewItem2637.png)

## Introdução

Implementada rotina para geração dos registros C490, C491 e C495. Estes registros são gerados com base nos cupons fiscais.

O sistema irá criar os registros quando possuir a geração atender as seguintes regras:

- Estar marcado o campo para geração dos registros.

- Possuir cupons fiscais no período.

- Os registros C491 e C95 serão agrupados pelo Código do Produto, CFOP, CST, Alíquota e Tipo de Tributação (Tributado, Isento ou Substituição tributária).
