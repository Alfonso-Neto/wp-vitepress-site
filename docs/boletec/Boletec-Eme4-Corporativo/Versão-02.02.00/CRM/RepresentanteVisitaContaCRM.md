# Representante Visita Conta CRM

![](lib/NewItem2637.png)

## Introdução

Realizada implementação para importação das Visita Conta do CRM, registradas no Força de Vendas, que são importadas e vinculadas no CRM do M3.

## Onde Faz?

1. 1. Acessar o menu CRM > Contas > Registrar Contas.

## Como Faz?

1. 2. Neste caso de uso foi implementado a referência opcional para o representante.

Será apresentada a tela:

![](images/NewItem1640.png)

Tela Registrar Contas.

## Onde Faz?

1. 3. Acessar o menu Vendas > Importação Gamatec > Importação Visitas CRM Gamatec.

## Como Faz?

1. 4. Neste caso de uso são importado os dados para Integração Gamatec da tabela Visitas Conta CRM.

Será apresentada a tela:

![](images/NewItem1642.png)

Tela Importação Visitas CRM Gamatec.

## Nota

Ao importar a visita, será efetuada a busca pelo código do representante informado na tabela GAMA\_VISITAS enviado pelo Força de Vendas e será efetuado o preenchimento da nova referencia.

Segue abaixo especificação da tabela GAMA\_VISITAS (tabela de integração GAMA) e Query para consulta da tabela GAMA\_VISITAS e também M3\_VISITACONT (Tabela M3), e exemplo de Insert SQL da tabela GAMA\_VISITAS – já incluindo o campo código do representante que precisará ser enviado pelo Força de Vendas.

Tabela: GAMA\_VISITAS

Campos: CNPJ\_CPFConta – Texto com CPF/CNPJ da Conta;

- CodigoConta – Código Inteiro da Conta

- DataFinalizacaoPendencia - Data

- DataPendencia - Data

- DataVisita - Data

- HoraVisita - Hora

- DescricaoPendencia – Texto Descrição

- DescricaoVisita – Texto Descrição

- EmailConta – Texto E-mail

- EnviadoEmailVisita (S=Sim ou N=Não)

- ObjetivoVisita - Texto Objetivo

- PendenciaFinalizada (S=Sim ou N=Não)

- TipoVisita //Informativo (N=Nova / A=Alterada / C=Concluída)

- VisitaPendente (S=Sim ou N=Não)

- CodigoRepresentante – Código Inteiro do Representante

Query de Consulta GAMA\_VISITAS

select CNPJ\_CPFCONTA as CPF\_CNPJ\_CONTA, CODIGOCONTA as CODIGO\_CONTA, DATAPENDENCIA, DATAVISITA,

HORAVISITA, DESCRICAOPENDENCIA, DESCRICAOVISITA, EMAILCONTA,

ENVIADOEMAILVISITA, OBJETIVOVISITA, PENDENCIAFINALIZADA,

TIPOVISITA, VISITAPENDENTE, CODIGOREPRESENTANTE from GAMA\_VISITAS

ORDER BY DATAVISITA DESC, HORAVISITA DESC

Query de Consulta M3\_VISITACONT (M3)

select Cli.codigo as Codigo\_Cliente,

A.id as ID\_VisitaM3,

E.identificacao as CPF\_CNPJ\_CONTA,

A.data, A.hora,

A.dtfinalpendencia,

A.dtpendencia,

A.descpendencia,

A.descricaodet,

A.objetivo,

A.pendencia,

REPR.CODIGO

from m3\_visitacont A

inner join m3\_contacrm B on B.id = A.idf\_contacrm

inner join M3\_Conta C on C.id = B.ida

inner join mtmg\_papelrel D on D.id = C.ida

inner join mtmg\_ident E on E.id = D.idf\_ident

inner join mtmg\_papelrel pC on pC.idf\_ident = E.ID

inner join M3\_Cliente Cli on Cli.ida = pC.id

inner join m3\_repre REPR on REPR.ID = A.IDF\_REPRESENTANTE

ORDER BY A.data DESC, A.hora DESC

Query Insert GAMA\_VISITAS

INSERT INTO GAMA\_VISITAS (CNPJ\_CPFCONTA, CODIGOCONTA, DATAFINALIZACAOPENDENCIA, DATAPENDENCIA, DATAVISITA,

HORAVISITA, DESCRICAOPENDENCIA, DESCRICAOVISITA, EMAILCONTA, ENVIADOEMAILVISITA, OBJETIVOVISITA, PENDENCIAFINALIZADA,

TIPOVISITA, VISITAPENDENTE, CODIGOREPRESENTANTE)

VALUES ('400.794.149-16', Null, '10/01/2015', '10/01/2015', '12/01/2015', '10:30:00', 'DESCRICAO', 'Teste', 'EMAIL', 'T', 'Teste', 'T', 'N', 'T', '1');

Query CREATE GAMA\_VISITAS

CREATE TABLE GAMA\_VISITAS (

ID\_VisitaM3 Integer,

CNPJ\_CPFCliente varchar(18),

CodigoCliente Integer,

DataFinalizacaoPendencia Date,

DataPendencia Date,

DataVisita Date,

HoraVisita TIME,

DescricaoPendencia varchar(120),

DescricaoVisita blob,

EmailCliente varchar(120),

EnviadoEmailVisita Char(1),

ObjetivoVisita varchar(120),

PendenciaFinalizada Char(1),

TipoVisita Char(1),

VisitaPendente Char(1) ),

CodigoRepresentante Integer
