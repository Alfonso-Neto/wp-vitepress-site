# Integração Serasa

![](lib/NewItem2637.png)

## Introdução

Necessita consultar a situação de CPF/CNPJ de clientes já cadastrados, e outras pessoas que ainda não são clientes, através de integração utilizando as opções pefin, concentre e crednet via WebService do Serasa (http://www.soawebservices.com.br).

## Onde faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais > Financeiro > Integração Serasa.

Será apresentada a tela:

![](images/NewItem86.png)

Tela Parâmetro Filiais.

## Onde faz?

1. 2. Acessar o menu Financeiro > Análise de Crédito – Consultas Serasa.

## Como faz?

1. 3. No caso de uso indicado, será apresentada uma tela com os campos:

- CPF.

- CNPJ.

- Filial.

- Identificação.

- Tipo de Consulta.

- O usuário deverá selecionar uma filial e pode optar por informar um CPF/CNPJ ou selecionar uma identificação que já esteja cadastrada no sistema.

## Nota

Caso o tipo de consulta selecionado seja crednet, será necessário identificar o estádo para pesquisa.

Feito isso, o usuário apertara no botão Efetuar Consulta onde o sistema abrirá uma conexão a fim de carregar as informações existentes referente ao documento solicitado.

Será apresentada a tela:

![](images/NewItem87.png)

Tela Consultas Serasa.

Sobre os tipos de consultas ao Serasa via WebService

Pendências Financeirás - PEFIN

Esta consulta informa a síntese cadastral do cliente como Nome, Nome da Mãe, Data de Nascimento e pendências financeirás. As pendências financeirás são: Dívidas com Instituições Financeirás, Administradoras de Cartões de Crédito, Concessionárias de Água, Luz, Telefonia etc.

Custo por transação: R$ 3,22.

Pendências Financeirás + Protestos do Estado - CredNet

Esta consulta informa a síntese cadastral do cliente como Nome, Nome da Mãe, Data de Nascimento e pendências financeirás. As pendências financeirás são: Dívidas com Instituições Financeirás, Administradoras de Cartões de Crédito, Concessionárias de Água, Luz, Telefonia além de Cartórios de Protestos do Estado selecionado.

Custo por transação: R$ 3,75.

Pendências Financeirás + Protestos Nacional + Ações Judiciais + Dívidas Vencidas + Participações em Falências - Concentre

Esta consulta informa a síntese cadastral do cliente como Nome, Nome da Mãe, Data de Nascimento e pendências financeirás. As pendências financeirás são: Dívidas com Instituições Financeirás, Administradoras de Cartões de Crédito, Concessionárias de Água, Luz, Telefonia, Cartórios de Protestos em todo Brasil, Ações Judiciais, Participações em Falências e Concordatas, Dívidas Vencidas.

Custo por transação: R$ 12,50.

|  |  |  |  |
| --- | --- | --- | --- |
| Características | PEFIN | CREDNET | CONCENTRE |
|  |  |  |  |
| Síntese Cadastral1 | ● | ● | ● |
| Alerta de Documentos Roubados/Extraviados | ● | ● | ● |
| Restrições Financeirás | ● | ● | ● |
| Pendências Internas SERASA2 | ● | ● | ● |
| Pendências Financeirás | ● | ● | ● |
| Pendências Varejo | ● | ● | ● |
| Cheques CCF/BACEN | ● | ● | ● |
| Cartório de Protestos |  | Estadual (últimos 5 registros) | Nacional |
| Grafias3 |  |  | ● |
| Ações Judiciais |  |  | ● |
| Falências e Concordatas |  |  | ● |
| Participações em Empresas com Falências/Concordatas |  |  | ● |
| Convém Devedores4 |  |  | ● |
| Custo por transação | R$ 3,22 | R$ 3,75 | R$ 12,50 |

Tela Características.

## Nota

Estes valores são correspondentes a data de criação deste documento.

- Retorna Nome / Razão Social, Nome da Mãe / Nome Fantasia, Data Nascimento / Data Fundação.

- Pendências Negativadas por nossa empresa.

- Outros possíveis nomes informados na praça.

- Dívidas Vencidas.
