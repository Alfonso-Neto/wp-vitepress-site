---
title: Totali Pos Pro – Venda com Cliente
date: '2025-06-23'
description: 'O Totali Pos Pro está preparado para verificar essas exigências legais
  de acordo com o seu Estado. Disponível com a opção Full Text Search,  que significa
  que a busca pode ser feita por qualquer parte do texto. Há três formas de selecionar
  os registros nas telas de pesquisa: Use as setas (↑ e ↓) para … Ler mais'
categories:
- Documentação
- Totali
- Totali PoS Pro
tags:
- PoS Pro
- Venda com Cliente
slug: totali-pos-pro-venda-com-cliente
featured_image: ''
---

- O Totali Pos Pro está preparado para verificar essas exigências legais de acordo com o seu Estado.
- Disponível com a opção *Full Text Search,* que significa que a busca pode ser feita por qualquer parte do texto.
- Há três formas de selecionar os registros nas telas de pesquisa:
  - Use as setas (↑ e ↓) para posicionar  no registro desejado e pressione a tecla [ENTER]
  - Selecione o registro com um clique do mouse e em seguida. pressione a tecla [ENTER]
  - Duplo clique no registro selecionado

**Tela Principal**

![](/images/2025/06/Pos_Pro_Tela_Principal.png)

## **Venda com Cliente**

A inserção do cliente pode ser feita antes ou depois de adicionar os produtos. Há três formas de inserir o cliente na venda:

### **Dados do Cliente > Botão [F11 – Clientes]**

Na tela de vendas, digite o documento do cliente (CNPJ ou CPF) e clique no botão [F11 – Clientes]. Se o cliente estiver previamente cadastrado, seu nome será exibido. Selecione o cliente e pressione a tecla [Inter] ou faça um duplo clique sobre o nome do cliente desejado.

![](/images/2025/06/Busca_Cliente_Documento_01.png)

![](/images/2025/06/Busca_Cliente_Documento_02.png)

![](/images/2025/06/Busca_Cliente_Documento_03.png)

### **Botão [F11 – Clientes] > Dados do Cliente**

Na tela de vendas, clique no botão [F11 – Clientes], digite o documento do cliente (CNPJ ou CPF) ou o nome do cliente (completo ou parte dele). Se o cliente estiver previamente cadastrado, seu nome será exibido, senão, serão exibidos nomes de acordo com os dados informados. Selecione o cliente e pressione a tecla [Enter] ou faça um duplo clique sobre o nome do cliente desejado.

![](/images/2025/06/Busca_Cliente_Nome_01.png)

![](/images/2025/06/Busca_Cliente_Nome_02.png)

![](/images/2025/06/Busca_Cliente_Nome_03.png)

![](/images/2025/06/Busca_Cliente_Documento_03.png)

### **Botão [F3 – PROCURAR CÓDIGO CLIENTE ]**

Clique no botão para mudar a busca pelo código do cliente. Essa opção é útil caso o operador saiba o código de cor. Importante destacar que,  uma vez acionado o botão, a busca pelo código passa a ser a busca padrão.

* Para voltar à busca pelo documento ou nome, basta clicar novamente para desabilitá-lo.*

![](/images/2025/06/Busca_Cliente_Codigo_01.png)

### **Botão [F8 – INSERIR | EDITAR ]**

Antes de inserir o cliente na venda, o cadastro do cliente pode ser editado/atualizado através desse botão, caso haja mudanças informadas pelo cliente.

![](/images/2025/06/Novo_Cliente_01-1.png)

### **Venda com Emissão de Nota Promissória**

Em operações de venda com Meio de Pagamento [CARNÊ] e cliente pessoa física, é possível emitir nota promissória para conferência e assinatura do cliente. A emissão ou não da nota promissória é definida por um parâmetro. [Acesse aqui o documento de configuração do parâmetro](/blog/totali/documentacao/totali-pos-pro-imprimir-nota-promissoria.md).

---

![](/images/2025/02/Importante.png)

- **Se não for  informado um cliente,  a NCF-e será emitida como Venda ao Consumidor.**
- **Caso o cliente não exista na base de dados, o cadastro pode ser feito no momento da venda. Veja o documento [Cadastro de Clientes](/blog/totali/documentacao/totali-pos-pro-cadastro-de-cliente.md#Cadastro_de_Clientes)**

---

---

### **PARÂMETROS RELACIONADOS**

- VALIDA_FINANCEIRO – Realiza validação financeira ao selecionar cliente na venda no Totali PoS e Totali Order Web?
- ‘BUSCAR_CLI_CHAVE_POS’ – Permitir filtrar o cliente através da Chave no PoS Pro?
  - https://docs.datainfo.inf.br/totali-pos-pro-buscar-cliente-pelo-codigo/
- IMP_PROMISSORIA_CONF‘ – Define se imprime promissória: P (Perguntar), N (Não imprimir), A (Imprimir automaticamente.)]
