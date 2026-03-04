# Cadastros de Contas Cartões CRE

![](lib/NewItem2637.png)

Cadastros de Contas Cartões CRE

Objetivo

Cadastrar as contas de contas de cartões CRE para importação de lançamentos de Cartões ou liquidação de documentos de venda [ Cupom, Nota Fiscal , Receitas ]

Cadastro

Importante que tenha uma conta para cada rede, evitando problemas no momento da conciliação de cartão.

Caminho da Tela: Elementos Fundamentais > Estrutura Interna > Contas Tesouraria > Contas Cartões Receber

Abaixo a relação de campos que é necessário preenchimento correto para funcionamento corretos de alguns recursos do sistema.

|  |  |
| --- | --- |
| Rede | Deve ser preenchido a rede correta para que o MPDV no momento de captura das informações do tef preencha dos dados corretamente, como a taxa.  Para quea  importação de [lançamento de Cartão CRE](../ImportarLancamentosCartaoCRE1.md) e MPDV aplique as taxas corretamente |
| Estabelecimento | Utilizado para importação de lançamento de cartão CRE da Rede Amex, por que amex trabalha com cÓdigo de estábelecimento no mesmo cnpj, exemplo da empresa possui Loja Virtual e Loja Física com o mesmo CNPJ e diversas filiais. É necessário para que o sistema importe os lançamentos na filial correta. |
| Gerenciar de Tef | Será utilizado pelo MPDV, pois quando é selecionado o cartão ele irá chamar o tef para que seja feita operação de cartão. |
| Taxas | Será a partir dessas configurações que o sistema irá alimentar os % taxas  administrativas do cartão, exceto o importação de lancamento de Cartão CRE, que importará o % de Taxa do arquivo.  Quando existe % taxa diferente poderá ser cadastrado as faixas, ou seja de 2 a 5 parcelas é xx% e de 6 a 12 yy% |

![](images/CadContaCartaoCRE.png)
