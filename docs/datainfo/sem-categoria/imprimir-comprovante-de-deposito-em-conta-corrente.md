---
title: Totali Commerce Web – Imprimir Comprovante de Depósito em Conta Corrente
date: '2024-12-13'
description: Totali Commerce Web Essa funcionalidade visa permitir o cliente a imprimir
  um comprovante do depósito gerado em Conta Corrente do cliente nos casos de devolução
  de venda.
categories:
- Sem categoria
tags: []
slug: imprimir-comprovante-de-deposito-em-conta-corrente
featured_image: ''
---

**Totali Commerce Web**

Essa funcionalidade visa permitir o cliente a imprimir um comprovante do depósito gerado em Conta Corrente do cliente nos casos de devolução de venda.

# **Configuração**

## Totali WSMiddleware

Acesse a aba [Modelos] e depois [Comprovante de Depósito] para definir o modelo de impressão a ser usado. O modelo padrão é bastante simples, contendo apenas informações essenciais. Caso o cliente deseje adicionar outras informações, deve entrar em contato com nossa consultoria.

Para obter o modelo padrão é necessário antes fazer uma devolução de venda e inserir os dados da nota devolução (Filial / Número da Nota / Número ECF / Código de Série /) nos campos e clicar em [Editar Modelo]. Clique em [Salva como] e grave o modelo em “C:\TotallMiddleware\Report\ComprovanteDeposito”.

![](https://docs.datainfo.inf.br/wp-content/uploads/2024/12/WSMid_Modelos-01.png)

Após a gravação, acesse novamente o mesmo caminho e selecione o modelo gravado no menu [Modelos].

![](https://docs.datainfo.inf.br/wp-content/uploads/2024/12/WSMid_Modelos-02.png)

Acesse Configurações por Empresa > aba [Impressão] > Comprovante de Depósito

Quando é feita uma devolução de venda via Commerce Web, é possível imprimir um comprovante de depósito na Conta Corrente do cliente. Defina uma impressora específica para imprimir o comprovante e o modelo de impressão. Caso não tenha um modelo definido, entre em contato com nossa consultoria para realizar a criação e a personalização do modelo.

A impressora definida aqui não gera impressão automática e foi criada para uso futuro, caso o cliente assim deseje, sendo, nesta caso, necessária a solicitação de implementação da funcionalidade. Apenas o [Modelo] é usado na impressão no momento da devolução. A impressora é definida diretamente na tela do Commerce Web.

![](https://docs.datainfo.inf.br/wp-content/uploads/2020/11/WSMid_Impressoes.png)

# **Utilização**

## Totali Commerce Web

Vendas > Devolução

Preencha os dados requeridos (Filial / ECF / Série / Número) e clique em [Pesquisar]. Marque os itens a serem devolvidos e em [Dados Complementares], selecione o [Motivo Devolução]. Clique em [Confirmar] para concluir.

![](https://docs.datainfo.inf.br/wp-content/uploads/2024/12/CW_Devolucao-de-Venda-01.png)

Na tela seguinte marque a opção [Imprimir], defina a impressora, role a página e clique em [Confirmar].

![](https://docs.datainfo.inf.br/wp-content/uploads/2024/12/CW_Devolucao-de-Venda-02.png)

Será gerada a NF-e de devolução a impressão do comprovante de depósito em Conta Corrente. O modelo padrão impresso ficará conforme abaixo:

![](https://docs.datainfo.inf.br/wp-content/uploads/2024/12/Comprovante-de-Deposito.png)

![](/images/2021/09/LogoGesti.png) [2024128933](https://gesti.datainfo.inf.br/chamado/atendimento/detalhe?COD_CHAMADO=2024128933)
