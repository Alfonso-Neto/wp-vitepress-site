# Cheque CRE - Informar o representante

![](lib/NewItem2637.png)

Cheque CRE - Informar o Representante

Efetuado tratamento para que no campo de identificação do Cheque CRE possa ser informado o representante do cliente.

Configurações

Caminho da Tela: Elementos Fundamentais > Tipo de Documento > Operações Tesouraria > Recebimentos Diversos

Criado dois novos parâmetros

|  |  |
| --- | --- |
| Obrigatório Cliente | Ao preencher liquidação com Cheque CRE será obrigado a informar o cliente |
| Utiliza Identificação Como Representante | No Documento de recebimento Diverso o campo identificação será alterado para [ Representante ] e será atribuído o representante do cliente cadastrado no cliente [ Vendas > Manutenção Comercial > Configurar Dados Cliente ]. No Registro do Cheque CRE criado após gravação do documento, o campo [ Identificação ] será alimentado o nome do representante informado no recebimento |

![](images/TipoDoctoRecebChequeCRERepresentante.png)

Utilização

Registrando Documento de Recebimento Diversos

Caminho da Tela: Financeiro > Tesouraria > Recebimentos Diversos

Na Imagem abaixo mostra como ficará a tela de Cheque CRE na liquidação do Documento

![](images/RecebChequeCRERepresentante.png)

Consultar Cheque CRE

Caminho da Tela: Financeiro > Tesouraria > Manutenção Cheque Recebimento > Consultar Cheque Recebimento

O Representante foi gravado como Identificação do Cheque CRE

![](images/ConsultaChequeCRERepresentante.png)
