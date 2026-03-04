---
title: Totali Pos Pro – Resgate de Pré-Venda
date: '2026-02-16'
description: Esse documento apresenta os processos para realizar uma operação de venda
  tendo como origem uma pré-venda registrada tanto no Order Desktop, quanto no Order
  Web Pro.
categories:
- Documentação
- Totali
- Totali PoS Pro
tags:
- Resgatar DAV Pos Pro
- Resgate de DAV no Pos Pro
slug: totali-pos-pro-resgate-de-pre-venda
featured_image: ''
---

Esse documento apresenta os processos para realizar uma operação de venda tendo como origem uma pré-venda registrada tanto no Order Desktop, quanto no Order Web Pro.

---

## **Informações Gerais**

- O padrão do Pos Pro resgata apenas as Pré-Vendas da filial em operação;
- Uma Pré-Venda de filial diferente só será listada para resgate caso seja parametrizado para isso. Saiba mais no final desse documento na seção [**PARÂMETROS RELACIONADOS**];
- Caso uma Pré-Venda seja gravada com um cliente cadastrado no mesmo momento, quando for feito o resgate, o usuário será informado de que o cliente ainda não foi integrado e exibirá uma mensagem solicitando para aguardar alguns instantes e tentar novamente.

## **Utilização**

Na tela principal, clique em [F7 DAV], dê um duplo clique no DAV/Pré-Venda desejado para resgatar os itens.

![](/images/2026/02/Resgate-DAV-01.png)

Selecione um DAV/Pré-Venda. Para resgatar, dê um duplo clique no registro selecionado. Alternativamente, pressione [ENTER] ou ainda, use o botão [F12]  para confirmar.

![](/images/2026/02/Resgate-DAV-02.png)

Após conferir os itens em tela, clique no botão [F12] para confirmar o resgate. Em caso de resgate parcial dos itens, pressione o botão [MARCAR/DESMARCAR TODOS], marque quais itens serão resgatados ou selecione os itens a serem resgatados diretamente na caixa de seleção à direita e pressione [F12] para confirmar.

![](/images/2026/02/Resgate-DAV-03.png)

Com os itens resgatados, pressione [F12 FINALIZAR], escolha a meio de pagamento, o plano desejado e finalize a operação de venda.

![](/images/2026/02/Resgate-DAV-04.png)

![](/images/2026/02/Resgate-DAV-05.png)

- **F2 DISPONIBILIDADE** – Exibe as opções disponíveis para pagamento, conforme o meio selecionado;
- **F6 CUPOM** – Insere um cupom de desconto;
- **F7 CRIAR PENDÊNCIA** – Pagamento fica pendente para os casos de venda com entrega, onde o operadr aguarda o retorno da cobrança para então finalizar o recebimento;
- **F10 COMPLEMENTO** – Abre a tela para informar transportadora, valor do frete e demais informações necessárias caso haja necessidade de entrega;
- **F8 CANCELAR CONDIÇÕES DE DAV** – Quando a operação de venda tem como origem um DAV/Pré-Venda no qual já foi definido o meio de pagamento e se desejava mudar para outro meio de pagamento;
- **F4 CONFIGURAR IMPRESSÃO** – Permite configurar a impressora para fazer a impressão do documento fiscal.

---

**PARÂMETROS RELACIONADOS:::**

- Exibir DAVs de todas as filiais para resgate no PoS Pro? – Habilite esse parâmetro para permitir que as Pré-Vendas de todas as filiais estejam disponíveis para resgate no PDV.
- Filtrar somente DAV sem entrega no PoS? – [Consulte documento de configuração e uso.](/blog/totali/documentacao/totali-pos-filtrar-somente-dav-sem-entrega.md)
