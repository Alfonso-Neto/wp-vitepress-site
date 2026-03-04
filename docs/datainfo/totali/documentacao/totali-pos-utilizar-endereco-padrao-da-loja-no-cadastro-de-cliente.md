---
title: Totali PoS – Utilizar endereço padrão da loja no cadastro de cliente
date: '2023-09-13'
description: 'Totali Commerce: A partir da versão 6.3 r3 Ao cadastrar um novo cliente,
  o endereço será preenchido com o endereço da filial em uso no PoS, visando acelerar
  o processo de venda quando é exigido informar um cliente na operação.'
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Cadastra Cliente no PoS
- Usa Endereço da Filial
slug: totali-pos-utilizar-endereco-padrao-da-loja-no-cadastro-de-cliente
featured_image: ''
---

**Totali Commerce: A partir da versão 6.3 r3**

Ao cadastrar um novo cliente, o endereço será preenchido com o endereço da filial em uso no PoS, visando acelerar o processo de venda quando é exigido informar um cliente na operação.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[LOJA_ENDERECO_PADRAO‘, ‘Utilizar endereço padrão da loja no cadastro de cliente do PoS?**], para que, ao cadastrar um novo cliente durante uma operação de venda, o endereço será preenchido automaticamente com o endereço da filial do cliente, permitindo que seja alterado, caso o operador assim desejar.

Parâmetro pode ser definido como Geral.

![](/images/2023/09/Parametro-Usa-Endereco-da-Filial.png)

# **Configuração**

## Totali Config

Ambiente > Outros > Auditoria > Parceiros

Defina cada item entre as opções [Obrigatório (sistema exige], [Opcional (sistema não verifica)] e [Desejável (sistema alerta)].

![](/images/2023/09/Parametros-Config-Cadastro-de-Parceiros-1.png)

# **Utilização**

## Totali PoS

Inicie uma operação de venda e informe um CPF/CNPJ. Se ainda não estiver cadastrado, clique em [F8 Insere] prossiga com o cadastro.

![](/images/2023/09/Insere-Novo-Cliente-01.png)

![](/images/2023/09/Insere-Novo-Cliente-02.png)

Clique em [F12 Confirma] para avançar para a página de [Endereço do Cliente], o qual virá já preenchido com o endereço da filial, podendo ser alterado pelo usuário, caso assim deseje.

![](/images/2023/09/Insere-Novo-Cliente-03.png)

Clique em [F 12 Confirma] para avançar para a tela de inserção dos itens e finalização da operação de venda.

![](/images/2023/09/Insere-Novo-Cliente-04.png)

![](/images/2021/09/LogoGesti.png) [2023072700](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023072700)
