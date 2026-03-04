# Tipo de Documento para Recebimento

![](lib/NewItem2637.png)

Cadastro do Tipo de Documento para baixa de cartão CRE

Caminho da Tela: Elementos Fundamentais > Tipos de Documento > Operações Tesouraria > Recebimentos Diversos

Pré-Requitos

Partes Documento:

oObrigatório Conter [ Operação Financeirá ] e [ Conta Financeirá ]

oNão deve conter [ Liquidação ]

oOpcional [  Anexos ]

![](images/ConfConcCartRecebimentoParte.png)

Configuração Parte Operações Financeirá

oObrigatório estár marcada a operação [ Recebimento Cartão CRE ]

![](images/ConfConcCartRecebimentoOperacao.png)

Integrações

|  |  |
| --- | --- |
| Tesouraria | Necessário para que o valor recebimento seja incluído na movimentação da conta bancária e saldo |
| Contabilidade Externa | Quando é feito envio desses lançamentos através de arquivos para Contabilidade  Necessário configuração de grade contábil |
| Contabilidade | Necessário para que lançamentos geração dos movimentos na Contabilidade  Necessário configuração de grade contábil |
| Comissão | Necessário apenas quando a comissão é paga na liquidação da parcela |

![](images/ConfConcCartRecebimentoIntegracoes.png)
