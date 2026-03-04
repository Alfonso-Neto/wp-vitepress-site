# Importação  de Extrato Bancário  OFX

![](lib/NewItem2637.png)

Importação  de Extrato Bancário  OFX

Até a versão 03.03.00 somente era possível fazer importação de extrato bancário através de arquivo texto. Foi disponibilizado a opção de importação de arquivo \*.OFX, disponibilizado de forma gratuita no Internet banking.

![](images/11nota.jpg) Apesar de existir um layout padrão, os bancos não o seguem, bancos homologados: Caixa, banco do Brasil, ViaCred e Itaú. Caso ocorra erro na importação com outros bancos, deve ser registrado um ticket solicitando ajuste.

Configurações

Caminho da Tela: Elementos Fundamentais >Estrutura Interna>Contas tesouraria>Contas Bancárias

Cada banco trata o número da conta bancária de forma diferente no arquivo, alguns incluindo o digito verificador e outros não, para tratar estár situação, foi criado o campo  [Número Conta Extrato OFX ] na conta bancária.

![](images/ContaBancaNroContaOFX.png)

Para alimentar o valor correto, editar o arquivo ofx, e verificar a informação contida no campo [ ACCTID ], copiar o número ali preenchido, retirándo os zeros a esquerda

![](images/ArcquivoOFX.png)

Utilização

Caminho da Tela: Financeiro>Tesouraria>Registrar Lançamento Extrato Bancário

Ações >  importar

Será Habilitado um painel, onde deverá ser informado o tipo de arquivo e o arquivo a ser importado

![](images/ImportExtratoOFX.png)
