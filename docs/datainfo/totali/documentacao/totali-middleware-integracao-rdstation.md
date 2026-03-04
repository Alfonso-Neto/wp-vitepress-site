---
title: Totali Middleware – Integração RDStation
date: '2025-01-30'
description: Totali Middleware – Versão 6.8 | Integração com a plataforma de
  RS Station Marketing. A RD Station é uma plataforma ferramenta de automação de marketing
  com múltiplos canais de engajamento que simplifica tarefas e aumenta performances.
  Nesta customização, cada venda realizada, gerará um contato (Lead) na plataforma
  para ser usado como fonte para ações de … Ler mais
categories:
- Documentação
- Totali
tags:
- Integração RD
- RD Station
slug: totali-middleware-integracao-rdstation
featured_image: ''
---

**Totali Middleware – Versão 6.8** | Integração com a plataforma de RS Station Marketing.

**A RD Station** é uma plataforma ferramenta de automação de marketing com múltiplos canais de engajamento que simplifica tarefas e aumenta performances. Nesta customização, cada venda realizada, gerará um contato (Lead) na plataforma para ser usado como fonte para ações de marketing digital.

---

# **Configuração**

## Totali WSMiddleware

Acesse as [Configurações por Empresa], duplo clique no cadastro da filial e acesse a aba [Integração] e por fim,  a sub-aba [RD Station Marketing] e insira as credenciais fornecidas pela plataforma e clique em [Salvar].

![](/images/2025/01/RD_Station_Integracao_API-1.png)

Ainda no WSMiddleware, acesse a aba [Integração] e na sub-aba [RD Station Marketing], ative a integração marcando o checkbox e defina um intervalo de tempo para que essa ação seja executada.

![](/images/2025/01/RD_Station_Integracao_Ativa.png)

---

## Totali Config

**Vendas > Origem da Venda**

Faça o cadastro de todas as origens de venda que deseja usar nos pedidos de venda. Essas origens aparecerão no Totali Order para serem selecionadas no momento de registro do DAV.

Somente as Origens de Venda **ativas** serão listadas e possíveis de serem selecionadas no Order Desktop em um DAV.

Habilite a opção [Envia para RDStation], para enviar para a plataforma as origens de venda ativas.

![](/images/2025/01/RD_Station_Config_Origemdavenda-1.png)

**Vendas > Natureza**

Selecione as naturezas de venda que deseja que sejam integradas e habilite a opção [Envia para RDStation Marketing].

![](/images/2025/01/RD_Station_Config_Natureza.png)

---

## Totali Order

**Principal > DAV/Pré-Venda > Outros Dados**

Após inserir os itens, cliente, plano de pagamento e demais dados, selecione a origem da venda e clique em [OK F12] para finalizar o DAV.

- **Somente as Origens de Venda ativas serão listadas e possíveis de serem selecionadas.**

![](/images/2025/01/RD_Station_Order_Origemdavenda.png)

No Totali Pos, resgate o DAV e finalize a operação de venda.

---

**Principal > Integração RD Station Marketing**

Acesse a tela onde as vendas integradas automaticamente poderão ser visualizadas. Todas as operações poderão ser visualizadas nessa tela, inclusive aquelas que, cujas Origens de Venda não estejam habilitadas para enviar para a plataforma RDStation.

![](/images/2025/01/RD_Station_Order_Tela_Integracao.png)

![](/images/2025/01/RD_Station_Order_Controle_de_Integracoes.png)

Use os filtros para buscar os dados, conforme a necessidade.

- **Filial**: Selecione a filial desejada para listas as vendas;
- **Parceiro**: Informe a filial e o código do cliente ou faça a busca usando a tela padrão;
- **Período**: Selecione uma data inicial e final para fazer a busca;
- **Origem da Venda**: Selecione uma das origens cadastradas e faça a busca;
- **Natureza**: Selecione uma natureza dentre aquelas marcadas para integrar;
- **Status de Envio**: Selecione um status e faça a busca.
  - Integrado
  - Não integrado
  - Integrado Cancelado
  - Integrado Devolução
- **Ordenação**: Defina o ordem em que os dados serão exibidos:
  - *Pedido em;*
  - *Código de Rastreamento;*
  - *Situação do DAV;*
  - *Enviado ao Cliente.*

---

## Platafoma RD Station Marketing

**Relacionar > Base de Leads (Contatos)**

Na plataforma, as vendas integradas geram os contatos e seu histórico.

![](/images/2025/01/RD_Station_Leads_Integrados01.png)

![](/images/2025/01/RD_Station_Leads_Integrados02.png)

![](/images/2025/01/RD_Station_Leads_Integrados03.png)

![](/images/2021/09/LogoGesti.png) [2024124916](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2024124916 "Integração RD Starion Marketing")
