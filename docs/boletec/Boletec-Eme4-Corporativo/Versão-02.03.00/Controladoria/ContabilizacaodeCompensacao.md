# Contabilização de Compensação

![](lib/NewItem2637.png)

## Introdução

A contabilização da conta por Tipo Classe financeirá funciona buscando a conta financeirá do documento envolvido e verificando a Classe da conta. A partir dessa classe é localizado nas contas contábeis Cliente/Fornecedor uma conta com essa mesma classe para usar na contabilização.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Contabilização > Consulta dos Atributos de Contabilização.

## Como Faz?

1. 2. Neste caso de uso foi implementado dois atributos na guia Atributo Contabilização chamados Conta Contábil Conta tipo Classe CPA e Conta Contábil Conta tipo Classe CPA.

Será apresentada a tela:

![](images/NewItem2339.png)

Tela Padrões Documentos.

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Operações Tesouraria > Compensação Receber x Pagar.

## Como Faz?

1. 4. Na contabilização de compensação deve ser usado o atributo para identificar a qual documento se refere a conta financeirá. Dessa forma na configuração de contabilização do tipo de documento deve ser selecionado o atributo de contabilização equivalente para a parte especifica.

Será apresentada a tela:

![](images/NewItem2338.png)

Tela Compensação Contas a Receber x Pagar.

## Nota

Na contabilização de outros tipos de documento o atributo “Conta Contábil Tipo Classe Financeirá”, pode continuar sendo utilizado pois quando a contabilização envolve apenas 1 documento esse problema não existe.
