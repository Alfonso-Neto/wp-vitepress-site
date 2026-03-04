# Pagamento Automatizado de Impostos - Santander

![](lib/NewItem2637.png)

## Introdução

Realizada implementação que permite efetuar os pagamentos automatizados de impostos, sem código de barras, utilizando o layout do banco Santander. Os impostos possíveis para este layout são: GPS, DARF, DARF SIMPLES, GARE, IPVA-DPVAT e Licenciamento.

Implementada parte para os Documentos de Despesas Diversas Instituição Pública. Nestá nova parte foram criados todos os campos necessários segundo a especificação do Segmento N (Banco Santander) e suas Informações Complementares (impostos) para informar os valores que o M3 não dispõe por documento.

Foi implementado a geração do arquivo de remessa do Segmento N e efetuado revisão e testes do Segmento O.

## Onde faz?

## 1.1. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Despesas > Instituições Públicas > Despesas Diversas.

## Como faz?

1. 2. Nova parte de Informações Complementares para configuração no Tipo de Documento.

Será apresentada a tela:

![](images/NewItem768.png)

Tela Despesas Diversas.

## Onde faz?

1. 3. Acessar o menu Financeiro > Despesas > Públicas > Registrar Despesas.

## Como faz?

1. 4. Neste caso de uso poderá ser registrado o Documento de Despesa Pública com a nova parte de Informações Complementares para o Pagamento Automatizado.

Com a nova parte de Informações Complementares, ao registrar um novo documento deverá ser informado o Tributo referente ao Pagamento e os dados que serão levados ao enviar a remessa no Pagamento Automatizado.

Será apresentada a tela:

![](images/NewItem421.png)

Tela Despesa Diversa Pública.

## Nota

Todos os dados deverão estár preenchidos corretamente para que a remessa seja gerada de acordo com o Layout do Segmento N e Anexo C.

O campo Identificação se trata de informações do Contribuinte, porém não está sendo utilizado por utilizar os dados da Filial do Documento.

[Clique aqui para baixar o Layout Troca de arquivos CNAB Santander](http://www.multsistemas.com.br/boletec/Download/Pagamento_a_Fornecedores_Layout_CNAB_240_-_v8.rar)
