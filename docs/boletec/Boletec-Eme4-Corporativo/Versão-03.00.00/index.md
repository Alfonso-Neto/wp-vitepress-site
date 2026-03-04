# Versão 03.00.00

![](lib/NewItem2637.png)

NOVIDADES DA VERSÃO 03.00.00

Contabilidade

[Contabilização por Moeda Funcional](http://www.multsistemas.com.br/boletec/download/ManualMoedaFuncional.pdf)

As Empresas que possuem matriz em outros países e quando se encaixam em algumas regras definidas pelo banco central, ela poderá realizar a sua contabilidade em outras moedas.

![](images/11nota.jpg)No Link acima possui a documentação completa do assunto, por se tratar de assunto extenso, o mesmo foi disponibilizado em pdf, o e foi produzido dentro dos conceitos contabeis.

Comercial

[Pedido de Venda - Carregar Itens de Cotações Diferentes](Comercial/PedidodeVendaCarregarItensdeCota.md)

Implementado opção para filtrar todas as cotações de venda em aberto do cliente que está sendo feito o pedido de venda

[Tributação de Produto por Lote](Comercial/TributacaodeProdutoporLote.md)

Em algumas situações a tributação de saída de produto pode ser diferente, de acordo com entrada do produto. Exemplo, o mesmo produto é comprado do mercado nacional ou comprado através de importação Direta.

Para atender essa necessidade foi implementado na tributação da Família poder informar o lote do produto.

[Integração WMS - Pedido de Venda Entrega Futura](Comercial/IntegracaoWMSPedidodeVendaEntreg.md)

Ao realizar uma venda onde parte do pedido será entregue no ato da venda e o restánte será entregue no futuro.

[Atualizar dados MDF-E - Tecnospeed](Comercial/AtualizardadosMDFETecnospeed.md)

Criada ação para atualizar os dados da MDF-E da tecnosped.

CRM

[Minhas Contas  - Ações Alterar responsável](CRM/MinhasContasAcoesAlterarresponsa.md)

Foi Disponibilizado na opção Ações > Alterar o responsável, onde pode ser selecionado os registros que se deseja alterar o responsável.

Financeiro

[Cancelamento CRE - Baixa Rápida](Financeiro/CancelamentoCREBaixaRapida.md)

Possibilidade de selecionar vários títulos a serem cancelados, como já existe na telas de recebimentos.

Impostos

[Inclusão campo Tabela de operações contribuição sped pis/cofins](Impostos/ClassificacoesTIPIInclusaocampoC.md)

Foi disponibilizado no cadastro da TIPI o campo [ Tabela de Operações Contribuição Sped Pis/Cofins ] para quando a empresa não utiliza o parâmetro [ Utiliza Classificação TIPI para Tributação Produto ] em parâmetros empresa

[Redução de Base de Calculo FCI menor que 40% - Estado PR](Impostos/ReducaodeBasedeCalculoFCImenorqu.md)

Segundo a legislação do Estado do PR, alguns NCMS possui um benefício fiscal de redução de base de cálculo, porém o mesmo se aplica apenas quando o produto possuir FCI  Inferior a 40%.

Elementos Fundamentais

[Atualização Cotação Indice Financeiro Automático](Elementos-Fundamentais/AtualizacaoCotacaoIndiceFinancei.md)

Alimenta as cotações dos índeces Financeiros de forma automática, buscando a informação do site do Bacen.

[Limite Tamanho Anexo](Elementos-Fundamentais/LimiteTamanhoAnexo.md)

Poder limitar o tamanho dos anexos cadastrados no sistema

[Configuração para considerar final de semana e Feriados no vencimento](Elementos-Fundamentais/Configuracaoconsiderarfinaldesem.md)

Implementado a opção para que o sistema antecipe ou postergue o vencimento das parcelas

[Unidade de Medida Tributável](Elementos-Fundamentais/UnidadedeMedidaTributavel.md)

No dia 1º de Novembro de 2016, a SEFAZ publicou a NT 2016/001 v.1.00. Esta nota técnica tem como objetivo estábelecer uma Tabela Padrão de Unidades de Medidas Tributáveis no Comércio Exterior. Ou seja, quando for emitida uma NF-e com Operação de Exportação [ tpNF = 1] e [ idDest = 3] ou com o CFOP igual a 1501, 2501, 5501, 5502, 5504, 5505, 6501, 6502, 6504 ou 6505, será gerado a Unidade Tributável [ uTrib ] compatível com a NCM informada conforme a tabela padrão em vigor.

Escrita Fiscal

[Geração Automática Rúbricas DIFA de Frete](Escrita-Fiscal/GeracaoAutomaticaRubricasDIFAdeF.md)

Na apuração de imposto de ICMS o sistema gere as rúbricas de Diferencial de Alíquota referente aos conhecimentos de Frete

Estoque

[Custo Medio Mensal por Almoxarifado](Estoque/CustoMedioMensalporAlmoxarifado.md)

Armazenar no sistema o custo médio mensal por almoxarifado. Nas movimentações de estoque foi criado um novo campo para amazenar está informação.

[Transferência Entre Filiais  - Carregar do Pedido de Venda](Estoque/TransferenciaEntreFiliaisCarrega.md)

Implementado a opção de carregar itens pedido de venda na transferência entre filiais, e poder fazer o controle de saldo do pedido de venda.
