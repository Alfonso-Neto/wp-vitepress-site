---
title: Totali Backoffice – Sugestão de Compra
date: '2022-07-19'
description: Totali Backoffice – Versão 6.1C | Para uma avaliação consistente
  dos estoques, o Sistema sugere os produtos que necessitam ser comprados. Vários
  parâmetros podem ser informados para que funcione de acordo com as necessidades
  da empresa
categories:
- Totali Backoffice
tags:
- Commerce Web
- Parâmetros Commerce Web
- Sugestão de Compra
slug: totali-backoffice-sugestao-de-compra
featured_image: ''
---

**Totali Backoffice – Versão 6.1C** | Para uma avaliação consistente dos estoques, o Sistema sugere os produtos que necessitam ser comprados. Vários parâmetros podem ser informados para que funcione de acordo com as necessidades da empresa

# **Configuração**

## Commerce Web

**Pedidos pendentes de reposição de todas as filiais:**o sistema verificará os pedidos pendentes em todas as filiais, independente da definição da filial de depósito. Para isso, deve ser configurado o parâmetro geral no Totali Commerce Web.**Considerar Pedidos Pendentes de Todas as Filiais – PEDIDO_TODAS_FILIAIS**,

Configurações > Parâmetros  > Parâmetros Gerais

#

Ativar o parâmetro **[‘DIST_SEM_ETAPA_APLI‘ – Gerar Pedido de Reposição na Distribuição sem a etapa Aplicar?]**  para que, após feita a distribuição de estoque (Backoffice: Principal > Compras > Distribuição > Gerar), não seja necessária a ação de Aplicar (Backoffice: Principal > Compras > Distribuição > Aplicar) e indo direto para o pedido gerado em (Backoffice: Principal > Compras > Pedidos > Reposição).

Configurações > Parâmetros > Parâmetros Gerais

![](/images/2022/07/Parametro-Pula-Etapa-Aplicar.png)

## Totali Config

Para Sugestão de Distribuição de Estoque, é possível limitar a quantidade de itens por pedido e fazer agrupamento por Departamento e por Classes. Defina os departamentos em **Produto >Departamento** e as classes em **Produto > Classes**. Após essa etapa, acesse:

Outros > Ambiente > aba Produto > aba Estoque > subaba > Distribuição

Defina a quantidade máxima de referências por pedido e como deseja que as referências sejam agrupadas. Isso fará com que os pedidos sejam separados para facilitar a logística de separação dos produtos no depósito.

- **Nenhum**: Considera somente a quantidade máxima de referências por pedido.
- **Departamento e Classes**: Considera a opção escolhida de agrupamento e divide os pedidos caso ultrapasse a quantidade máxima de referências definida.

![](/images/2022/07/Config-Produtos-Agrupados.png)

# **Utilização**

## Sugestão de Compra

Principal > Compras > Pedidos > Registro/Sugestão

![](/images/2022/07/Sugestao-de-Compra-Nativa.png)

![](/images/2022/07/Sugestao-de-Compra-01.png)

**Estoque mínimo**: Quando selecionado serão sugeridos os produtos cujo saldo projetado alcance estes valores. Valor de estoque mínimo pode ser por filial ou geral.

**Ponto de pedido**: Quando selecionado serão sugeridos os produtos cujo valor configurado alcance a quantidade definida.

**Média do período anterior**: Leva em consideração duas datas definidas.

**Mesmo período do ano anterior**: Leva em consideração duas datas definidas.

**Sazonalidade**: Considera um período específico onde o produto é mais vendido.

**Estoquegôndola**: Quando selecionado serão sugeridos os produtos cujo valor configurado alcance a quantidade definida.

**Estoquemáximo**: Quando selecionado serão sugeridos os produtos cujo valor configurado alcance a quantidade definida.

![](/images/2022/07/Sugestao-de-Compra-02.png)

**Filial:** Permite selecionar mais de uma filial para apresentação das sugestões de compras das filiais selecionadas e finalizando com a emissão de um único pedido de reposição. Uma filial pode receber a mercadoria e posteriormente emitir uma transferência para a outra filial. Para que esse filtro seja utilizado, o parâmetro geral: Considerar Pedidos Pendentes de Todas as Filiais – PEDIDO_TODAS_FILIAIS, deve estar desabilitado.

**Manter estoque até**: Se no período avaliado, foram vendidos 2 un. por dia, por exemplo, e se deseja manter estoque por 30 dias, a sugestão vai sugerir 60 un.

**Tipo de sugestão aplicada por filial**: Esse filtro possui 3 opções:

- Nenhuma: Vai considerar todas as filiais
- Sugestão individualizada por filial: Vai considerar a necessidade de cada filial
- Sugestão agrupada pelo depósito: Considera o saldo da filial considerada como Depósito ou Centro de Distribuição.

**Considerar as transferências na sugestão:** Se habilitado, o sistema fará a sugestão de compras baseado também na quantidade de produtos que foram feitas transferências entre as filais.

Outras informações sobre os filtros, pode-se obter clicando no ícone de informações para exibir uma tela adicional.

![](/images/2022/07/Sugestao-de-Compra-04.png)

## Sugestão de Reposição

Principal > Compras > Pedidos > Reposição/Sugestão

São transferências realizadas entre filiais, podem uma delas ser considerada como filial principal, concentrando um maior estoque ou ainda como uma filial definida como centro de distribuição. As telas possuem pequenas alterações para atender a função. Neste caso, por exemplo, não tem a opção de escolha de filiais por ser sempre um pedido da filial logada para outra filial pré-definida antes da pesquisa de [Sugestão]

![](/images/2022/07/Sugestao-de-Compra-03.png)

## Sugestão para Cotação de Preço

Principal > Compras > Pedidos > Sugestão para Cotação de Preço

As telas são as mesmas utilizadas na sugestão para registro de compras.

![](/images/2022/07/Sugestao-de-Compra-02.png)

## Sugestão para Distribuição de Estoque

Principal > Compras > Distribuição > Gerar

Permite gerar através da Sugestão, várias combinações entre filiais para fazer uma distribuição de estoque. Ao finalizar, serão gerados e gravados vários pedidos de distribuição, conforme as opções escolhidas. Também neste caso, a tela de [Sugestão] possui algumas modificações para atender à função.

![](/images/2022/07/Sugestao-de-Compra-05.png)

É possível adicionar um fornecedor e uma sequência de notas na pesquisa. Opção adicionada em 04/2024.

![](/images/2022/07/Adicionar-Notas-na-Pesquisa.png)

![](/images/2021/09/LogoGesti.png) [2022047611](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022047611)

![](/images/2021/09/LogoGesti.png) [2024014510](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2024014510)
