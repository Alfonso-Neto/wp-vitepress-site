# Obrigatoriedade de Identificação

![](lib/NewItem2637.png)

## Introdução

Realizada implementação para que as obrigatoriedades de campos como CPF/CNPJ, Endereço, Telefone e E-mail sejam pelo Papel Cliente, ou seja, não seja consistido ao usuário quando outros papéis relacionamentos estiverem sendo gravados sem os valores como CPF/CNPJ, Endereço, Telefone e E-mail.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa > Geral > Geral.

## Como Faz?

1. 2. Neste caso de uso foram implementado os parâmetros Obrigatório CNPJ/CPF Cliente, Obrigatório Endereço Cliente, Obrigatório Telefone Cliente e Obrigatório E-mail Cliente. Com esses parâmetros marcados, ao incluir um novo cliente, irão ser consistidos a obrigatoriedade de preenchimento dos campos CPF/CNPJ, Endereço, Telefone e E-mail.

Será apresentada a tela:

![](images/NewItem908.png)

Tela Parâmetros Empresa.

## Nota

A consistência será mostrada ao usuário pela inclusão de Cliente pelos casos de uso de cadastro de cliente, Pessoa Física e Jurídica simplificada e cadastro de Pessoa Física e Jurídica Completo, porém nos casos de uso de Pessoa Física e Jurídica somente será consistido caso o a pessoa contenha o papel cliente.
