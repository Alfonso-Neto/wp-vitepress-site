# DCTF / DIRF

![](lib/NewItem2637.png)

## Introdução

Foi criado tratamento para a geração do DCTF diretamente do M3 para importação no programa de validação.

A geração tem como base as despesas lançadas em Despesas Públicas. Para identificar referente a que tributo é referente cada lançamento, foi criado um novo campo no documento de despesa para ser informado o imposto a que se refere.

Os lançamentos de Despesas Públicas podem ser gerados de forma automática, através da integração Despesas e o lançamento manual. Para que o lançamento automáticos, para que seja preenchida a informação do campo Imposto, foi criado na aba Integrações Despesas a seleção do imposto a ser lançado. Para os lançamentos manuais, o campo apenas deve ser selecionado, caso seja necessário o envio para a DCTF.

Atualizar o sistema para versão 1.86.44

Criar Tipo de Imposto de retenção de Pis/Cofins/Csll retidos.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Impostos > Tipos de Impostos.

## Como Faz?

1. 2. Incluir.

- Preencher os campos Descrição e Código.

- Periodicidade: Quinzenal.

- Código de Receita: Número de 6 dígitos, conforme tabela da receita.

- Tipo: PIS/COFINS/CSLL RETIDOS.

## Nota

Caso o mesmo imposto possuir mais de um código de receita, deve ser cadastrados dois impostos. Exemplo IRRF, para 1708 e 0561.

Nos tipos de documentos de que geram as despesas automaticamente, deve ser configurado o imposto de geração. Exemplo nota compra:

## Onde Faz?

1. 3. Acessar o menu Elementos Fundamentais > Tipos de Documentos > Compras > Notas Fiscais de Compras.

## Como Faz?

1. 4. Alterar o tipo de documento que gera as despesas públicas.

- Acessar a aba Integração Documento > Despesas.

- Neste existirá dois novos campos: Imposto IRRF e Impostos CSRF.

- Deve ser selecionado o imposto referente a cada um destes, levando em consideração o código de receita.

Após executada as configurações acima, deve-se executar os scripts abaixo, para assim atribuir aos documentos gerados automaticamente, o imposto referente a cada um deles.

delete from mtm\_tabelas where tabela = 'M3\_TPREGDIRF';

UPDATE m3\_DoctoDesPu SET BaseCalculo = NULL;

UPDATE m3\_DoctoDesPu SET idF\_imposto = NULL;

UPDATE m3\_DoctoDesPu SET idF\_imposto = (SELECT D.ID

                                        FROM m3\_docto a

                                        INNER JOIN m3\_partedocto b ON b.idf\_docto = a.id

                                        INNER JOIN m3\_DoctoImp c   ON c.ida       = b.id

                                        INNER JOIN m3\_imposto d    ON d.id        = c.idf\_imposto

                                        WHERE D.TIPO IN ('6','7','8','9','G')

                                        and m3\_DoctoDesPu.IDF\_DoctoOrigemDesp = A.ID

                                        AND m3\_DoctoDesPu.valliquido          = c.valimposto

                                        GROUP BY D.ID

                                        HAVING COUNT(\*) = 1)

WHERE m3\_DoctoDesPu.IDF\_DoctoOrigemDesp  NOT IN (SELECT a.id

                                                  FROM m3\_docto a

                                                  INNER JOIN m3\_partedocto b ON b.idf\_docto = a.id

                                                  INNER JOIN m3\_DoctoImp c   ON c.ida       = b.id

                                                  INNER JOIN m3\_imposto d    ON d.id        = c.idf\_imposto

                                                  WHERE D.TIPO IN ('6','7','8','9','G')

                                                  GROUP BY a.id, c.valimposto, A.DOCTODIGITADO, A.FD, A.DATAEMI

                                                  HAVING COUNT(\*) > 1);

update m3\_doctodespu

   set dataentrada =

   (SELECT MIN(a.datavcto) FROM m3\_doctodespu p

   INNER JOIN m3\_docto      d ON d.id = p.idf\_doctoorigemdesp

   INNER JOIN m3\_partedocto c ON d.id = c.idf\_docto

   INNER JOIN m3\_cabpadocto b ON c.id = b.ida

   INNER JOIN m3\_doctoparc  a ON b.id = a.idf\_cabparcdocto

   inner join m3\_docto      q on q.id = p.ida

   where (m3\_doctodespu.id = p.id)

   group by p.id,

            p.dataentrada,

            q.dataemi)

   where idf\_imposto = (select aa.id from m3\_imposto aa where aa.tipo = 'G');

Os documentos lançados manualmente, devem ser informado o imposto que se refere. Para isto siga os seguintes passos:

## Onde Faz?

1. 5. Acessar o menu Financeiro > Despesas > Públicas > Registrar Despesas.

## Como Faz?

1. 6. Alterar a despesa.

- Preencher campo IMPOSTO.

## Nota

Atentar-se ao código de receita do imposto.

Para gerar a DCTF

## Onde Faz?

1. 1. Acessar o menu Extração de Informações > Demonstrativo Débitos/Créditos Tributários Federais > Gerar.

## Como Faz?

1. 2. Preencher os dados do cabeçalho Geral e Outros.

- Marcar os Registros a serem gerados.

- Confirmar.

## Nota

O M3 gera os registro Cabeçalho, R01, R02, R03, R10, R11 e T9.

Gerar o Arquivo

## Onde Faz?

1. 1. Acessar o menu Extração de Informações > Demonstrativo Débitos/Créditos Tributários Federais > Consultar.

## Como Faz?

1. 2. Selecionar a geração desejada.

- Clicar em Ações > Gerar Arquivo.

- Apresentara a tela solicitando o local para gravar o arquivo.

Para gerar a DIRF

## Onde Faz?

1. 1. Acessar o menu Extração de Informações > Declaração de Impostos - DIRF > Gerar.

## Como Faz?

1. 2. Marcar as opções desejadas.

- Confirmar.

Gerar o Arquivo

## Onde Faz?

1. 1. Acessar o menu Extração de Informações > Declaração de Impostos - DIRF.

## Como Faz?

1. 2. Selecionar a geração desejada.

- Clicar em Ações > Gerar Arquivo.

- Apresentara a tela solicitando o local para gravar o arquivo.

## Onde Faz?

1. 3. Acessar o menu Centra de Informações > Relatórios > Fechamento > DIRF.

## Como Faz?

1. 4. Para conferencia da DIRF foi desenvolvido o relatório que segue abaixo.

## Nota

Caso o relatório não esteja disponível [clique aqui para download.](http://www.multsistemas.com.br/boletec/Download/Formato%20DIRF%20com%20ajustes.rar)
