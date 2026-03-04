---
title: EME4 – Manufatura – Elementos Fundamentais
date: '2024-02-27'
description: 'Produto Objetivo Parametrizar o produto acabado, semiacabado e os materiais
  para habilita-los no manufatura  Configuração Família Produto Caso de uso: Elementos
  Fundamentais > Produto > Família Produto – Famílias Assunto Produtos
  Acabados É necessário habilitar o produto para os seguintes papéis: Manufatura –
  habilita o produto para aparecer na Ordem de Produção Produzido – habilita
  … Ler mais'
categories:
- EME4
- EME4 Manufatura
tags: []
slug: eme4-manufatura-elementos-fundamentais
featured_image: ''
---

#

# Produto

## Objetivo

Parametrizar o produto acabado, semiacabado e os materiais para habilita-los no manufatura 

## Configuração

## Família Produto

Caso de uso: Elementos Fundamentais > Produto > Família Produto – Famílias Assunto

### Produtos Acabados

É necessário habilitar o produto para os seguintes papéis:

- **Manufatura** – habilita o produto para aparecer na Ordem de Produção
- **Produzido** – habilita o produto para poder registrar as Entradas de Produto e as movimentações de estoque

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura_papel_manufatura.png)

Para cada Família assunto crie o registro para a filial especificada conforme abaixo:

**Família Produzido**

- Filial
  - Classificação
  - Almoxarifados
  - Unidades

**Família Manufatura**

- Filial
  - Classificação
  - Almoxarifados
  - Unidades

![](/images/2024/02/Produto_ManufaturaFilial.png)

### Matéria prima e materiais

É necessário habilitar o produto para os seguintes papéis:

- **Composição Produzido** – habilitar o produto para ser consumido como um Semiacabado na [Lista de Material](/blog/modulos/eme4-manufatura/eme4-manufatura-engenharia.md#Lista_de_material)

Para cada Família assunto crie o registro para a filial especificada conforme abaixo:

**Família Composição Produzido**

- Filial
  - Classificação
  - Almoxarifados
  - Unidades

![](/images/2024/02/Produto_ComposicaoProduzido.png)

### Produtos Semiacabados

É necessário habilitar o produto para os seguintes papéis:

- **Manufatura** – habilita o produto para aparecer na Ordem de Produção
- **Produzido** – habilita o produto para poder registrar as Entradas de Produto e as movimentações de estoque
- **Composição Produzido** – habilitar o produto para ser consumido como um Semiacabado na [Lista de Material](/blog/modulos/eme4-manufatura/eme4-manufatura-engenharia.md#Lista_de_material)

![](/images/2024/02/Produto_Semiacabado.png)

Para cada Família assunto crie o registro para a filial especificada conforme abaixo:

**Família Composição Produzido**

- Filial
  - Classificação
  - Almoxarifados
  - Unidades

**Família Produzido**

- Filial
  - Classificação
  - Almoxarifados
  - Unidades

**Família Manufatura**

- Filial
  - Classificação
  - Almoxarifados
  - Unidades

## Produtos

Caso de uso: Elementos Fundamentais > Produto > Família Produto > Produto – Produto Manufatura

**Pré-requisito** – Habilitar [Família  Manufatura e Produzido](#Produtos_Acabados)

Para ver os parâmetros do Manufatura no produto navegue conforme abaixo:

- Clique na aba **Produtos**
- Escolha o ***produto*** e de um duplo clique para abri-lo
- Clique na aba **Produto Manufatura**

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura.png)

No produto manufatura temos os seguintes parâmetros:

- Geral
- Conta
- Refugo
- Almoxarifados
- Unidades

**Geral**

Caso de uso: Elementos Fundamentais > Produto > Família Produto > Produto > Produto Manufatura – Geral

- **Demanda –** Informa o tipo de demanda do produto conforme as opções:
  - **Demanda Dependente –**  consiste em matérias-primas e semielaborados que são aplicados e gerados durante a produção, cuja demanda depende dos itens acabados finais.
  - **Demanda Independente –** consiste nos produtos cuja demanda independe de outros componentes, ou seja, produtos acabados ou aqueles não associados a manufatura, como consumíveis.
- **Emite Baixa** – Informa o tipo de baixa do produto conforme as opções: 
  - **Serviço**: serão geradas reservas para as ordens de produção e baixas fora do movimento de apontamento.
  - **Processo**: serão geradas reservas para as ordens de produção e a baixa dos materiais irá ocorrer de forma concomitante aos apontamentos.
- **Linha de produção** – É um local físico destinado a fabricação ou montagem dos produtos da empresa. Uma ordem referente a determinado produto poderá eventualmente ser executada também em uma linha de produção diferente do padrão do produto.
- **Usuário Programador** – Responsável pela Linha de Produção. Também pode ser o responsável somente por determinados produtos, mas não é comum isto.
- **Origem Ordem**
  - **Emitido do EME4**
  - **Integrado** ( SEED ou outro sistema de APS )

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura_geral.png)

**Conta**

Elementos Fundamentais > Família Produto > Produto > Produto Manufatura – Conta

- **Conta Financeira –** Informa a conta contábil de custo do produto
- **Centro de Custo** – Informe o centro de custo produtivo do produto

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura_conta.png)

**Refugo**

Elementos Fundamentais > Família Produto > Produto > Produto Manufatura – Refugo

- **Percentual Refugo**
- **Aponta Refugo** – São duas as opções para seleção do apontamento de refugo:

  1. **Baixa**
  2. **Retrabalho**
- **Estoca Refugo** – Quando selecionado indica que o estoque de refugo dos produtos da família será controlado separadamente do produto aprovado.
- **Produto Refugo**– Permite especificar um único produto de refugo genérico para todas as operações do produto principal relacionados a família. Nesse caso o produto refugo deve ser obrigatoriamente um produto diferente do produto principal. ***Importante***: esse campo somente estará habilitado quando tiver sido selecionada a opção de “Estoca Refugo”.
- **Proporção Refugo Produto –**Relação de proporção entre a unidade de medida do produto refugo e a unidade de medida do produto principal relacionado a família, determinando um fator de conversão entre essas unidades.  ***Importante:***esse campo somente estará habilitado quando tiver sido selecionada a opção de “** Estoca Refugo**”.
- **Refugo Custo Subproduto**– Permite identificar como o estoque de refugo será valorizado. Se estiver assinalado, a entrada será feita ao custo subproduto do produto refugado. Caso contrário a entrada será feita ao custo de produção acumulado até o ponto em que ocorreu o refugo. ***Importante***: esse campo somente estará habilitado quando tiver sido selecionada a opção de “Estoca Refugo”.

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura_refugo.png)

**Almoxarifado**

Elementos Fundamentais > Família Produto > Produto > Produto Manufatura – Almoxarifado

Este é o almoxarifado da fabrica usado pelo produto acabado ou semielaborado

- Preencha o almoxarifado da fabrica que será usado como padrão
- Pode ser cadastrados outros almoxarifados alternativos

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura_almoxarifado-1.png)

**Unidades**

Elementos Fundamentais > Família Produto > Produto > Produto Manufatura – Unidades

Este é a unidade de medida usada pela fabrica para o produto acabado ou semielaborado

- Preencha a unidade de medida que será usada como padrão na Ordem de produção
- Pode ser cadastradas outras unidades alternativas, mas não é comum

![](/images/2024/02/elementos_fundamentais_produto_produto_manufatura_unidades.png)

### Produtos consumidos como materiais

Para uma correta baixa de material deve ser configura os parâmetros de **Composição Produzido**

Habilitar o Papel Composição Produto

![](/images/2024/01/image-25.png)

**Em Produto > Produto Assunto > Produto Composição Produzido**

Escolha a filial do produto

**Classificação preencha os campos:**

- Conta Financeira
- Centro de Custo

![](https://api.asm.skype.com/v1/objects/0-eus-d4-ebbabdc396e4fa2028758f3168d19fcb/views/imgpsh_fullsize_anim)

Se aparecer a mensagem abaixo nos apontamentos de produção é porque os produtos não estão configurados com a conta financeira citada acima.

![](/images/2024/01/image-26.png)

**Aba Almoxarifado**

Este é o almoxarifado usado pela fabrica para consumir o material

- Preencha o almoxarifado da fabrica que será usado como padrão
- Pode ser cadastrados outros almoxarifados alternativos

**Aba Unidades**

Este é a unidade de medida usada pela fabrica para consumir o material

- Preencha a unidade de medida que será usada como padrão na Ordem de produção
- Pode ser cadastradas outras unidades alternativas, mas não é comum

**Aba Códigos Alternativos**

Não tem necessidade de usar este cadastro para o manufatura, pois na [Lista de material](/blog/modulos/eme4-manufatura/eme4-manufatura-engenharia.md#Lista_de_material) temos o conceito de produto Alternativo que faz esta função

# Fornecedor

Caso de uso: Elementos Fundamentais > Relacionamentos > Localizações > Fornecedores

Habilitar categoria de fornecedor Matéria prima e material secundário.

Nos [parâmetros por filial > formulários](https://docs.datainfo.inf.br/?p=30829&preview_id=30829&preview_nonce=296a76d29a&post_format=standard&_thumbnail_id=-1&preview=true#Aba_Formularios) é parametrizado quais categorias são usadas como filtro para os formulários web.

O fornecedor pode ser da categoria:

- Fornecedor Matéria Prima
- Fornecedor Material Secundário

![](/images/2024/01/image-27-1.png)

# Tipos de documentos

Serve para parametrizar as partes usadas pelo documento do produto

### Produção > Entradas de Produção

Caso de uso: Elementos Fundamentais > Tipos de Documentos > Produção > Entradas de Produção

Para que os registros de entrada de produção e baixa de matérias tenham contabilizações separadas para fins de custo, é necessário parametrizar para o documento gerar os seguintes itens:

#### **Partes Documento**

**Elementos Fundamentais > Tipos de Documentos > Produção > Entradas de Produção – Partes Documentos**

Habilite os itens:

- Item Produção S/Composição – Para Entrada de Produto Acabado
- Item Baixa Só Composição – Para Baixa de material

Observação: Lembrar que Co-produto e Sub-produto são classificados como “Produto S/Composição” e que geram entrada no estoque mesmo que estejam na lista de material.

![](/images/2024/01/image-28.png)

#### **Integração Documento**

Habilite a integração com a qualidade para que este tipo de documento seja usado pelos formulários WEB.

![](/images/2024/01/image-29.png)

### Manufatura > Ordem Produção Manufatura

#### **Partes Documentos > Aba Geral**

Preencher os tipos de documentos e tipo de numeração do Lote:

- *Tipo de Documento Entrada Produto Fabricado* – É o tipo de Entrada de Produção para produto Fabricado.
- *Tipo de Documento Entrada SubProduto* – É o tipo de Entrada de Produção para SubProduto ou CoProduto (Para Coproduto pode ser usado o mesmo tipo do Fabricado).
- *Tipo de Documento Baixa Materiais* – É o tipo de Entrada de Produto para composição, ou seja, os produtos usados na produção do produto fabricado e que precisam ser Baixados do Estoque.
- *Tipo de Numeração do Lote* – É o formato usado para gerar automaticamente a numeração do Lote.

![](/images/2024/02/TipoDocumentoManufatura.png)
