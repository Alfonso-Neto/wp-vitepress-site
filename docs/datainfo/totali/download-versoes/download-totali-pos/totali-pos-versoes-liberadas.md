---
title: Totali PoS – Versões Liberadas
date: '2023-11-16'
description: 'Autoria: Departamento de Qualidade de Software Empresa: Totali Sistemas
  Ltda. www.totali.inf.br'
categories:
- Download Versões
- Totali PoS
tags: []
slug: totali-pos-versoes-liberadas
featured_image: ''
---

Autoria: Departamento de Qualidade de Software

Empresa: Totali Sistemas Ltda.

[www.totali.inf.br](https://www.totali.inf.br/)

---

# Informativo

A atualização do banco de dados deve ser feita com devido acompanhamento da equipe de suporte ou consultoria, em dia ou horário que a loja não esteja atendendo.

---

# **Totali PoS Versão 16.0 r4**

Data Liberação: 05/02/2026

### Novidades e Correções

- Corrigida inconsistência no Order Web para marcar as Pré-Vendas resgatadas corretamente. Ticket [2025056992](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025056992).

### Download Atualizador Totali PoS

<https://files.totall.com.br/instaladores/TotaliPOS/Instalador/16.0/TotaliPOSInstaller.zip>

---

# **Totali PoS Versão 15.9 r6**

Data Liberação: 09/01/2026

### Novidades e Correções

………………………………………………………………..

### Download Atualizador Totali PoS

<https://files.totall.com.br/instaladores/TotaliPOS/Instalador/15.9/TotaliPOSInstaller.zip>

---

# Histórico de Versões

Correções e implementações acumuladas em cada versão/release.

## **Versão 16.0**

### Release 3

- Reforma tributária. Integração EME4 x TOTALI.

### Release 2

- Reforma tributária. Ajuste para que na emissão dos documentos fiscais, seja sempre usada a Classificação Tributária da Natureza de operação. Nos casos em que o produto tenha uma classificação tributária específica, a mesma precisa ser configurada no cadastro, e nesses casos, será usada nos documentos fiscais.

### Release 1

- Reforma tributária. Emissão de documentos fiscais com classificação tributária pela natureza da operação. Aplicação dos parâmetros para deduzir o ICMS, PIS e COFINS da base do IBSCBS.

## **Versão 15.9**

### Release 6

- Sem novas atualizações e/ou correções em relação à versão anterior

### Release 5

- Sem novas atualizações e/ou correções em relação à versão anterior

### Release 4

- Sem novas atualizações e/ou correções em relação à versão anterior

### Release 3

- Sem novas atualizações e/ou correções em relação à versão anterior

### Release 2

- Sem novas atualizações e/ou correções em relação à versão anterior

### Release 1

- Foi realizado um ajuste para que não seja exibido desconto em produtos que não possuem desconto. Quando o parâmetro ‘Preço Informado substitui o preço de tabela no PoS/Order?’ (Commerce Web) estiver ativo, o desconto não será exibido, mesmo que o produto possua desconto cadastrado. Por outro lado, se o parâmetro estiver desativado e o produto possuir desconto, este será exibido normalmente. Ticket 2025042254.

---

## **Versão 15.8**

### Release 6

- Sem atualizações e/ou correções nesta release.

### Release 5

- Sem atualizações e/ou correções nesta release.

### Release 4

- Foi realizado um ajuste para que não seja exibido desconto em produtos que não possuem desconto. Quando o parâmetro ‘Preço Informado substitui o preço de tabela no PoS/Order?’ (Commerce Web) estiver ativo, o desconto não será exibido, mesmo que o produto possua desconto cadastrado. Por outro lado, se o parâmetro estiver desativado e o produto possuir desconto, este será exibido normalmente. Ticket 2025042254.

### Release 3

- Sem atualizações e/ou correções nesta release.

### Release 2

- Adicionadas duas novas opções para pesquisa de cliente: Geral e Avançada. Na busca “Geral”, retornam nomes associados do cliente. Na busca “Avançada” retorna o nome do cliente conforme está cadastrada. Ticket 2025046474.
- **Criado novo botão [F10 Outras Operações] para reimpressão de vendas com cartão de crédito, débito, boleto e Vale-Compra. F5 Funções > F8 Outros – 806.** Ticket 2025036515.
- Criada uma parametrização que visa possibilitar que o desconto configurado em um plano de pagamento, seja aplicado em uma operação de venda que já tenha desconto proveniente de alguma campanha configurada no Commerce Web. Ticket 2024103653.
- Parâmetro que permite ou não usar o meio Vale-Compra para cliente “Consumidor Final” não estava funcionando, não exibindo a  mensagem ao usuário de que um cliente precisa ser informado. A mensagem que retornava também estava com caracteres inválidos. Ticket 2025021331.
- Dav faturada no Pos continuava sendo apresentada sem ícone indicativo no Order Web.
- Foi feita uma melhoria na validação onde aparece o ícone para mostrar corretamente quando o DAV está aberto ou já resgatado. Ticket 2024102891.

---

## **Versão 15.7**

### Release 7

- Adicionadas duas novas opções para pesquisa de cliente: Geral e Avançada. Na busca “Geral”, retornam nomes associados do cliente. Na busca “Avançada” retorna o nome do cliente conforme está cadastrada. Ticket 2025046474.
- **Criado novo botão [F10 Outras Operações] para reimpressão de vendas com cartão de crédito, débito, boleto e Vale-Compra. F5 Funções > F8 Outros – 806.** Ticket 2025036515.
- Criada uma parametrização que visa possibilitar que o desconto configurado em um plano de pagamento, seja aplicado em uma operação de venda que já tenha desconto proveniente de alguma campanha configurada no Commerce Web. Ticket 2024103653.
- Parâmetro que permite ou não usar o meio Vale-Compra para cliente “Consumidor Final” não estava funcionando, não exibindo a  mensagem ao usuário de que um cliente precisa ser informado. A mensagem que retornava também estava com caracteres inválidos. Ticket 2025021331.
- Dav faturada no Pos continuava sendo apresentada sem ícone indicativo no Order Web.
- Foi feita uma melhoria na validação onde aparece o ícone para mostrar corretamente quando o DAV está aberto ou já resgatado. Ticket 2024102891.

### Release 6

- Parâmetro “PRECO_INFORMADO” estava interferindo nos produtos que usam gabarito para ler etiqueta de balança. Ticket 2023120832.
- Plano de pagamento indevido aparecia como opção quando usuário usava pagamento em dinheiro. Ticket 2025029413.
- Não exibia todos os itens da venda ao consultar os detalhes da venda na tela de recebimento de débitos. Ticket 2024110725.

### Release 5

- Liberação protocolar para sincronização das versões do Commerce.

### Release 4

- Melhoria na tela de busca de clientes quando feito através do nome. Corrigida a indexação para trazer corretamente os primeiros resultados conforme o nome buscado. Ticket 2024118417.
- Realizada implementação para que, após realizar reimpressão, volte para a mesma tela da Função 806, ao invés de retornar para a tela inicial. Ajustada a busca do documento a ser reimpresso através dos filtros disponíveis na tela. Ticket 2024061180.
- Melhoria na tela de Recebimento de Débitos ao usar o botão [Atualizar Dados] na integração com outros sistemas. Obriga usuário a selecionar o cliente antes de atualizar os débitos. Permite a busca do cliente informando o documento com pontuação. Ticket 2024082397.

## **Versão 15.6**

### Release 5

- Ajuste para que um usuário cadastrado como Administrador esteja visível na lista de vendedores. Ticket 2024025856.
- Criada uma validação para não permitir que o usuário insira data de entrega antes de inserir um produto. Ticket 2024114482.
- Enviar as informações que o Middleware precisa para alimentar os campos XPED e NITEMPED no arquivo XML na Guarda. Ticket 2024102884.
- Corrigida a inconsistência onde o POS não aceitava mais de um plano com pagamento em dinheiro à vista. Ticket 2024104299.

### Release 0

- Parametrizada a possibilidade de emissão de nota com dupla redução da base de cálculo do ICMS nas operações e prestações que destinem mercadorias, bens e serviços a consumidor final não contribuinte do Imposto sobre Operações relativas à Circulação de Mercadorias e sobre Prestações de Serviços de Transporte Interestadual e Intermunicipal e de Comunicação – ICMS, localizado em outra unidade federada.. Ticket 202305/7445.

---

## **Versão 15.5**

### Release 4

- Adicionada validação para tratar melhor a identificação do produto informado quando é um item de venda ou quando é uma referência com apenas 3 dígitos. Ticket 2024064533.

### Release 3

- Ajustes no resgate de Vale-Troca quando era emitido em uma filial e resgatado em outra. Ticket [202402/6330](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2024026330).

### Release 2

- Ajustes no recebimento de parcelas quando plano de pagamento possui desconto para pagamento antecipado. Ticket 202311/3597.
- Ajuste no processo de programa de fidelidade Gimplus . Ticket 202401/10788.

### Release 1

- Correção de inconsistência no fechamento de caixa quando existia um depósito de troco em Conta Corrente ou Faturamento, resultante de uma operação de venda . Ticket 202401/3742.
- Alterado o sistema para considerar corretamente o CSOSN 103. Ticket 202401/5675.
- Implementação do TEF Auttar com DLL utilizando WSLocal/ACBr. Ticket 202309/9485.
- Exibição de observações contidas no cadastro do cliente na tela de recebimento de parcelas. Função parametrizada no modo [Geral] e por [Filial]. Ticket 202309/6649.

---

## **Versão 15.4**

### Release 4

Ajuste na condição para considerar valores negativos como Sangria na impressão do lançamento por função. Ticket 202305/12449.

### Release 3

Inclusão de alterações para possibilitar a gravação da descrição do produto (header) quando é do tipo “kit” na base de dados. Anteriormente, gravava somente os produtos que compunham o kit. Ticket 202310/8962.

### Release 2

**Função 892 – Configurações de Fórmulas** – Ajuste no Termo de Confissão de Dívida para correta exibição do valor da dívida. Ticket 202308/8858.

**Função 891 – Configurações de Ambiente** – Ajuste no campo onde é definida a velocidade da impressora para permitir a alteração que estava fixada em 115.200. Ticket 202307/5357.

---

## **Versão 15.3**

### Release 8

- Correção na Validade de Promoção por quantidade vendida em estoque.
- Consulte o documento para mais informações: https://docs.datainfo.inf.br/totali-order-sempre-realizar-a-reserva-dos-itens-do-dav-quando-opcao-televendas-estiver-habilitada
