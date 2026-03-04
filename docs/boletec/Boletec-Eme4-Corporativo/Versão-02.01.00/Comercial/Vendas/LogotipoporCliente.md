# Logotipo por Cliente

![](lib/NewItem2637.png)

## Introdução

Realizada implementação do campo Logo nas configurações de dados do cliente, para que seja informado o mesmo. Também ao gerar o complemento da NFe, o sistema cria a tag `<xTexto>` com o logo tipo.

## Onde Faz?

1. 1. Acessar o menu Vendas > Manutenção Comercial > Configurar Dados Cliente.

## Como Faz?

1. 2. Neste caso de uso basta informar o Logo tipo para o cliente.

Será apresentada a tela:

![](images/NewItem1125.png)

Tela Configurar Dados Cliente.

## Nota

Quando o sistema gerar o complemento da NFe, ele vai ler esse parâmetro e criar a tag `<xTexto>` com o parâmetro informado.

No Módulo Server Manager deve seguir da seguinte maneirá:

## Onde Faz?

1. 4. Cadastros > Filial de Impressão.

## Como Faz?

1. 5. Deve ser selecionado o Layout: LayoutBlutrade.

- A extensão do arquivo deve ser .jpg.

- Todas as logos devem ser depositadas no diretório C:\Program Files (x86)\G2KA Sistemas\NFe Server\report\LayoutBlutrade\Logo .

- Caso seja a logotipo 1, a nomenclatura da imagem será “logo1”. Caso seja logotipo 2, será “logo2”, de acordo com a configuração no Sistema M3.

Será apresentada a tela:

![](images/NewItem1562.png)

Tela Neo Grid.

## Nota

O DANFe receberá somente 6 tipos de logos diferentes.
