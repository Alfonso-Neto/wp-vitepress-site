# Remessas de Cobrança Para FIDC

![](lib/NewItem2637.png)

Remessas de Cobrança Para FIDC

Sistema possui recurso de envio de cobrança  para FIDC, será utilizado o layout CNAB 400 Bradesco com algumas informações adicionais. Abaixo a lista das FIDC liberadas:

![](images/20.png)
Sifra

![](images/20.png)
Banpar

![](images/20.png)
Mega

![](images/20.png)
Credit

![](images/20.png)
ZZA

Configurações

Caminho da Tela: Elementos Fundamentais > Estrutura Interna  > Contas Tesouraria > Contas Bancárias

Banco Layout : 237 - Bradesco.

Chave NFE FIDC:

|  |  |
| --- | --- |
| Nenhuma | Deixar como nenhuma quando a remessa enviada direto ao banco ou onde a FIDC não exija a chave NFE |
| Detalhe Tipo 4 | Será gerado uma uma nova linha com o registro 4 conforme layout que encontra-se mais abaixo |
| No Final Detalhe Atual | No Registro 1, na posição 401 a 445 será gerado a chave NFE da nota |

![](images/11nota.jpg)Deve ser feita as configurações de cobrança bancárias normalmente para geração de nosso numero

![](images/ContaBancariaFIDC.png)

Layout do Detalhe Tipo 4

![](images/FIDCRegistro4.png)

Exemplo de Arquivo com Detalhe tipo 4

![](images/FIDCDETALHE4.png)
