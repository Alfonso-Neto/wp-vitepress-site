---
title: Totali Middleware – Integração BitFuel
date: '2025-10-10'
description: Totali Middleware – Versão 6.10 | Integração com a plataforma BitFuel
  A BitFuel é uma plataforma de e-commerce especializada em autopeças.
categories:
- Documentação
- E-Commerce
- Totali Middleware
tags:
- Integração
- Integração Bitfuel
slug: totali-middleware-integracao-bitfuel
featured_image: ''
---

**Totali Middleware – Versão 6.10** | Integração com a plataforma BitFuel

**A BitFuel** é uma plataforma de e-commerce especializada em autopeças.

---

# **Configuração**

## Totali WSMiddleware

Acesse as [Configurações por Empresa], duplo clique no cadastro da filial e acesse a aba [Integração] e por fim,  a sub-aba [BitFuel] e insira as credenciais fornecidas pela plataforma e clique em [Salvar].

![](/images/2025/10/BitFuel_Dados_Integracao_API-1.png)

Ainda no WSMiddleware, acesse a aba [Integração] e na sub-aba [BitFuel], ative a integração marcando o checkbox e defina um intervalo de tempo para que essa ação seja executada.

![](/images/2025/10/BitFuel_Ativa_Integracao.png)

---

## Totali Commerce Web

Após a integração dos pedidos do E-Commerce, os mesmos ficarão disponíveis para a separação física, separação no sistema e emissão do nota fiscal e etiqueta de envio da mercadoria.

### **Separação > Imprimir Separação**

Nesta primeira etapa, faz-se a impressão física no pedido para a separação física dos produtos.

- Use os filtros para selecionar o pedido a ser impresso e separado. Selecione a Filial e informe a data do pedido. Por padrão, a data será sempre a atual, podendo ser modificada livremente.
- Selecione o pedido a marque o combox à esquerda e clique em [Próximo];

![](/images/2025/10/Imprimir_Separacao_01.png)

- Selecione a impressora a ser usado e clique em [Próximo];

![](/images/2025/10/Imprimir_Separacao_02.png)

- Clique em [Finalizar];

![](/images/2025/10/Imprimir_Separacao_03.png)

Após a separação física estar concluída, deve fazer a separação no sistema para permitir a emissão da nota fiscal e etiqueta de envio.

### **Separação > Separar de Mercadorias**

Por padrão, serão listados os pedidos realizados na data atual. Caso o pedido a ser separado seja de uma data anterior, utilize os filtros disponíveis. Selecione um deles e clique em [Atualizar].

![](/images/2025/10/Separacao_01.png)

Duplo clique no pedido a ser separado para abrir a tela onde será feita a separação;

![](/images/2025/10/Separacao_02.png)

Marque os itens a serem separados clicando no combobox e, em seguida, clique em [Confirmar];

![](/images/2025/10/Separacao_03.png)

Após a separação, retorne para Separação > Imprimir Separação para fazer a emissão da nota fiscal. Todos os pedidos aparecem mas somente aqueles com a coluna [Sit. Seperação] como “Totalmente Separado”, é possível emitir a nota.

![](/images/2025/10/Gera_Nota_Fiscal_01.png)

Na tela [Dados Complementares], defina a modalidade de [Frete], informe uma transportadora na divisão [Transportadora] e na divisão [Volume], informe a quantidade de volumes. Clique em [Confirmar].

![](/images/2025/10/Gera_Nota_Fiscal_03.png)

![](/images/2025/10/Gera_Nota_Fiscal_02.png)

![](/images/2025/10/Gera_Nota_Fiscal_04.png)

### **DAV/Pré-Venda > Controle de Orçamentos**

Após a emissão da nota fiscal, faça a impressão da etiqueta de envio do pedido. Localize o DAV filtrando por [Situação no E-commerce] = [Faturado] e clique o botão [Alterar Situação do E-Commerce].

![](/images/2025/10/Bitfuel_Imprime_Etiqueta_01.png)

Se desejar, já pode ser alterada a situação para [Produto Enviado]. Clique no botão [Imprimir] para gerar o arquivo no formato pdf e fazer a impressão da etiqueta de envio. O arquivo será aberto em outra aba do navegador.

![](/images/2025/10/Bitfuel_Imprime_Etiqueta_02.png)

![](/images/2025/10/Bitfuel_Imprime_Etiqueta_03.png)

![](/images/2021/09/LogoGesti.png) [2025052414](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025052414)

![](/images/2021/09/LogoGesti.png) [2025104617](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2025104617)
