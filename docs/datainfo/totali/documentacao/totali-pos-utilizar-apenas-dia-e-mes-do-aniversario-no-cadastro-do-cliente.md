---
title: Totali PoS – Utilizar Apenas Dia e Mês do Aniversário no Cadastro do
  Cliente
date: '2023-09-13'
description: 'Totali Commerce: A partir da versão 6.3 r3 Ao cadastrar um novo cliente,
  o ano de nascimento fica invisível na tela.'
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Ano de Nascimento
- Cadastro de Clientes no PoS
- Novo Cliente
- Somente Dia e Mês
slug: totali-pos-utilizar-apenas-dia-e-mes-do-aniversario-no-cadastro-do-cliente
featured_image: ''
---

**Totali Commerce: A partir da versão 6.3 r3**

Ao cadastrar um novo cliente, o ano de nascimento fica invisível na tela.

# **Configuração**

## Totali Commerce Web

Ativar o parâmetro **[APENAS_DIAMES_DATNAS‘, ‘Utilizar apenas Dia/Mês do Aniversário na data de nascimento do cliente no cadastro do PoS?**], para que, ao cadastrar um novo cliente durante uma operação de venda, o ano de nascimento fique invisível na tela. Operador pode escolher entre preencher os dados ou deixar como [Indefinido].

Parâmetro pode ser definido como Geral.

![](/images/2023/09/Parametro-Utiliza-Somente-Dia-e-Mes.png)

## Totali Config

Ambiente > Outros > Auditoria > Parceiros

Defina cada item entre as opções [Obrigatório (sistema exige], [Opcional (sistema não verifica)] e [Desejável (sistema alerta)].

![](/images/2023/09/Parametros-Config-Cadastro-de-Parceiros-1.png)

# **Utilização**

## Totali PoS

Inicie uma operação de venda e informe um CPF/CNPJ. Se ainda não estiver cadastrado, clique em [F8 Insere] prossiga com o cadastro.

![](/images/2023/09/Insere-Novo-Cliente-05.png)

Em [Nascimento], serão exigidos somente dia e mês, que podem ser selecionados no menu. Caso essa campo esteja definido como [Opcional] no Totali Config, virá preenchido como [Indefinido]

![](/images/2023/09/Insere-Novo-Cliente-06.png)

Clique em [F12 Confirma] para avançar para a página de [Endereço do Cliente], o qual virá já preenchido com o endereço da filial, podendo ser alterado pelo usuário, caso assim deseje.

![](/images/2023/09/Insere-Novo-Cliente-03.png)

Clique em [F 12 Confirma] para avançar para a tela de inserção dos itens e finalização da operação de venda.

![](/images/2023/09/Insere-Novo-Cliente-04.png)

![](/images/2021/09/LogoGesti.png) [2023072700](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023072700)
