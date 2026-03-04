# Não Permitir Cobrança Bancária de Titulos

![](lib/NewItem2637.png)

## Introdução

Criado parâmetro no cadastro de Tipo de Cobrança para filtrar somente títulos que de devem ser enviados para cobrança bancaria. Este parâmetro tem como finalidade evitar que títulos que são cobradas através de carteirá, por exemplo, não sejam enviados para o banco. Ou seja, as cobranças em que os clientes fazem o pagamento em balcão, não ficarem disponíveis para ser enviados para cobrança bancária ou mesmo a impressão de boletos.

A única configuração a ser efetuada é marcar no tipo de cobrança que o mesmo não deve ser enviado para cobrança. Destá maneirá o sistema não apresentará mais os títulos ao Preparar Remessa Bancária ou Imprimir Bloquetos. Para isto proceda da seguinte maneirá:

## Onde Faz?

1. 1. Acessar o menu Elementos Fundamentais > Financeiros > Tipos de Cobranças.

## Como Faz?

1. 2. Altere o Tipo de Cobrança Desejado, exemplo Carteirá.

- Marcar o parâmetro "Não Permitir Cobrança Bancária"

Será apresentada a tela:

![](images/liblibTipoCobrana1.png)

Tela Tipos de Cobranças.

- Confirmar Tipo Cobrança.

Após fechar e abrir o sistema, ao acessar os menus de Emitir Bloquetos e Preparar Remessa Bancária, o sistema não irá mais exibir as parcelas que possuírem este tipo de cobrança.
