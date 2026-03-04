# Atualização de Estoque CFOP

![](lib/NewItem2637.png)

## Introdução

## Atualização de Estoque CFOP

Deverá ser criado dois novos campos na parte Outros Dados do tipo de documento para configuração da fórmula do texto fiscal

(Outros Dados Compras e Outros Dados Documento).

O primeiro campo se chamará Utiliza Fórmula para Texto Fiscal e o outro campo será Fórmula Texto Fiscal.

Deverá ser criado nova tabela para guardar os campos possíveis da fórmula, que inicialmente serão os campos de base e valor dos impostos.

No evento Verificar Atualização da parte outros dados deverá ser resolvido a fórmula e concatenado as informações com as informações já

possivelmente preenchidas neste campo.
