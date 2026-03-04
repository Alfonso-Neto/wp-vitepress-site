# Unidade de Conversão Pelo Fornecedor

![](lib/NewItem2637.png)

Unidade de Conversão Pelo Fornecedor

Algumas situações em que o mesmo produto é comprado de fornecedores diferentes, e a unidade de medida é saco, porém o fornecedor X possui saco  de 20Kg  e Fornecedor Y de 60 KG. Para resolver estás situações, foi criado fator de conversão por Identificação.

Configurações

Caminho da Tela: Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

![](images/ParamEmpresaGeral.png)

Marcar o parâmetro [ Permite Unidade Conversão por Identificação ], marcando esse parâmetro, no cadastro de produto, aba unidades, ao cadastrar fator de conversão entre as unidades será habilitado o campo Identificação.

![](images/ParamEmpresaGeralFatoConversaoUnidade.png)

Configuração Cadastro de Produto

Caminho da Tela: Elementos Fundamentais > Produtos > Famílias Produtos

Incluir a unidade de medida de compra do Fornecedor, no exemplo abaixo [ Sc ], incluir o fator de conversão para unidade padrão de estocagem, informar os campo Identificação e Código Alternativo.

![](images/11nota.jpg)É necessário preencher o código alternativo, para no caso do mesmo fornecedor possuir para o mesmo produto, fator de conversões diferente.

![](images/CadProdutoFatConvIdentificacao.png)

Utilização

Caminho da Tela: Compras > Notas Fiscais > Registrar Notas Fiscais de Compra

Registrar a nota fiscal informando os itens através do código alternativo, informar a unidade de compra, conforme exemplo abaixo. No momento que gravar a nota fiscal o estoque será convertido para unidade padrão de estocagem, usando o fator de conversão do fornecedor e código alternativo.

![](images/NotaCompraFatConvIdentificacao.png)

Consulta Movimentação Estoque

Caminho da Tela: Estoque > Consulta Ficha Movimentação Estoque

![](images/ConFichaMovEstoqueFatConversao.png)
