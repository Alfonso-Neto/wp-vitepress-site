# Importar Lançamentos Cartão CRE

![](lib/NewItem2637.png)

Importar Lançamentos Cartão CRE

Objetivo

Criar registros de receitas relacionado a vendas de cartões. Este recurso somente deve ser utilizado para empresa que apenas utiliza o controle financeiro no Mult M3, para empresas que utilizam o módulo de vendas as informações já são geradas pelo módulo de vendas. ![](images/11nota.jpg)Disponível a partir da versão 2.04.02

Configurações

Necessário configurar o tipo de Documetno de receitas Diversas. [Como Configurar](../../../../Módulos/Financeiro/Conciliação-Cartão-CRE/Configuração-Cartão-CRE/TipodeDocumentoReceitasDiversas.md)

Necessário configurar o tipo de Documento de estorno.[Como Configurar](../../../../Módulos/Financeiro/Conciliação-Cartão-CRE/Configuração-Cartão-CRE/TipodeDocumentoEstornoValorCarta.md)

Necessário configurações para importação. [Como Configurar](../../../../Módulos/Financeiro/Conciliação-Cartão-CRE/Configuração-Cartão-CRE/index.md)

Utilização

Caminho da Tela: Financeiro > Conciliação Cartão CRE > Importar Lancçamentos Cartão CRE

|  |  |
| --- | --- |
| Caminho | Caminho da pasta onde será dispobilizado  os arquivos para importação |
| Layout | Qual layout será utilizado. Opções : CIELO e AMEX |
| Tp. Docto Rece. Diversa | Irá carregar o tipo de documento pré configurado.[Como Configurar](../../../../Módulos/Financeiro/Conciliação-Cartão-CRE/Configuração-Cartão-CRE/index.md) |
| Tp. Docto Rece. Canc. | Irá carregar o tipo de documento pré configurado.[Como Configurar](../../../../Módulos/Financeiro/Conciliação-Cartão-CRE/Configuração-Cartão-CRE/index.md) |
| Conta Tesouraria | Qual a conta de cartão a receber será utilizada na importação. No caso do AMEX é necessário cadastrar o campo estábelecimento para a identificação correta da conta. [Como Cadastrar](../../../../Módulos/Financeiro/Conciliação-Cartão-CRE/Configuração-Cartão-CRE/CadastrosdeContasCartoesCRE.md) |

![](images/ImpLancCartaoCRE.png)

Regras de Funcionamento

- Existe controle para o que o mesmo arquivo não seja importado mais de uma vez

- É necessário informar a conta Tesouraria.

- Para o AMEX é necessário cadastrar o código de estábelecimento no cadastro de cartão, para que o sistema entenda em qual filial deve ser importado o registro, por que o arquivo da vem os registros de todas as filiais. Caso o código do estábelecimento não for informado, será importado todos os registros na conta selecionada

- Em caso de erro na importação, não será importado nenhum registro, tendo a necessidade de verificação pelo usuário do motivo do erro e reimportação após ajuste da causa do erro.

Após a importação dos lançamentos serão apresentados os registros conforme imagem abaixo:

Cartões CRE: Mostra os registros importados

Cartões CRE Cancelados: São os cancelamentos de cartões que podem ocorrer junto administradora

![](images/ImplanctoCartaCRE.png)
