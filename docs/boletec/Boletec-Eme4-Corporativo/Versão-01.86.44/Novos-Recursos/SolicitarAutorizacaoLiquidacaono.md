# Solicitar Autorização Liquidação no MPDV

![](lib/NewItem2637.png)

## Introdução

Implementado novo parâmetro como proteção, para não permitir que o operador de caixa altere a condição de pagamento informado na pré venda.

Na negociação com o vendedor, o cliente mencionou que pagaria com Cartão. Por ser uma condição de garantia de recebimento, o vendedor forneceu um desconto maior sobre os produtos. Ao chegar no caixa e executar o pagamento, o cliente mencionou que o pagamento seria efetuado com cheque. Esta condição por não ter a mesma garantia de recebimento do cartão, necessitaria de uma analise de crédito e o desconto talvez não fosse aplicado.

No momento em que o caixa tentasse liquidar o cupom com o tipo de pagamento diferente, o sistema irá solicitar a senha do supervisor ou irá bloquear a ação do operador de caixa.

O tipo de documento de pré venda deve usar como parcelamento o tipo Crediário.

## Nota

O sistema só irá exigir a liberação de alteração quando for selecionado no caixa os tipos de pagamento CHEQUE e DUPLICATA. Para os demais tipos de pagamento o sistema não fará a consistência pois estes são considerados recebimentos seguros.

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Configurações Gerais > Parâmetros Filiais > Automação Comercial > Controle Estações MPDV

## Como Faz?

1. 2. Selecionar a filial desejada e clicar em alterar

- Acessar a aba "Política de Caixa"

- Campo "Alterar Forma Liquidação Carregada da Pré-Venda"

Este campo vai possuir as seguintes opções:

- Permitir: não irá solicitar senha de supervisor ao selecionar o tipo de pagamento diferenciado;

- Permitir com senha: quando o operador de caixa selecionar a condição diferente da selecionada na pré venda, o sistema irá solicitar o usuário e senha do supervisor de caixa.

- Não Permitir: neste caso o sistema não irá permitir em nenhum momento que seja efetuado a alteração do tipo de pagamento.

Após efetuada a configuração, é necessário fazer a importação das Configurações da Filial no MPDVInt, no computador do caixa.

Módulos Necessários:

- M3

M3Paf`<AHL>`

M3PafAdmin`<AHL>`

- MPDV

MPDVIntegrador
