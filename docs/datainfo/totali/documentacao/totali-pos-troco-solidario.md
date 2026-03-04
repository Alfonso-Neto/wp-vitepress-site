---
title: Totali PoS – Troco Solidário
date: '2022-12-23'
description: Totali PoS – Versão 15.1B r39  Contempla a prática da doação consensual
  de troco dos clientes à entidades e órgãos beneficentes escolhidos pelo estabelecimento.
  Importante destacar que é permitida uma entidade por vez, previamente selecionada
  e somente quando o pagamento é feito em espécie e em moeda corrente (R$).
categories:
- Documentação
- Totali
- Totali PoS
tags:
- Troco Solidário
slug: totali-pos-troco-solidario
featured_image: ''
---

**Totali PoS – Versão 15.1B r39**

Contempla a prática da doação consensual de troco dos clientes à entidades e órgãos beneficentes escolhidos pelo estabelecimento.

Importante destacar que é permitida uma entidade por vez, previamente selecionada e somente quando o pagamento é feito em espécie e em moeda corrente (R$).

# **Configuração**

## Totali Config

Parceiros> Conta Corrente

Crie uma Conta Corrente específica para receber os depósitos provenientes de doação voluntária dos clientes, conforme imagem abaixo. A Descrição é uma sugestão e pode ser definida de acordo com a sua preferência. Informe uma [Filial] xque fará uso da Conta Corrente.

![](/images/2022/12/Cria-CC-para-Troco.png)

Outros >Ambiente > Aba C/C > Conta Corrente para Doação de Troco.

Informar a conta corrente na qual será feito o depósito dos valores arrecadados nas doações.

![](/images/2022/12/Config-CC-para-Doacao-1.png)

Outros > Filiais > Aba Doação de Troco

Informar a entidade que receberá o valor arrecadado através das doações dos clientes. A entidade precisa estar cadastrada no Totali Backoffice para cumprir essa etapa. [Clique Aqui](#Totali%20Backoffice) para ver detalhes.

![](/images/2022/12/Config-Entidade-1.png)

## Totali Backoffice

Principal > Parceiros > Cadastro > aba Identificação

A entidade que vai receber o troco solidário deverá estar cadastrada na retaguarda e definida como [Entidade] em [Pessoa].

![](/images/2022/12/Cadastra-Entidade.png)

Na Aba [Conta Corrente] adicione a conta criada no Totali Config, clicando no sinal indicativo de “+” no canto superior direito e grava a configuração.

![](/images/2022/12/Conta-Corrente-da-Entidade-02.png)

## Totali Pos

Acesse o Menu F5 Funções para configurar a fórmula de impressão do comprovante de depósito em Conta Corrente da doação.

![](/images/2022/12/Config-Formula-01.png)

Acesse a opção [F8 Outros].

![](/images/2022/12/Config-Formula-02.png)

Avance as páginas até encontrar a opção [892 | Configurações de fórmulas].

![](/images/2022/12/Config-Formula-03.png)

Informe o Usuário e Senha do Operador, o qual deve possuir a permissão 0011 no cadastro de usuários do Backoffice. Dúvidas sobre o cadastro de usuários, acesse o documento clicando [AQUI](/blog/totali/totali-backoffice/totali-backoffice-cadastro-usuarios-permissoes-e-papeis.md). Avance clicando em [Confirma].

![](/images/2022/12/Config-Formula-04.png)

Avance as páginas até encontrar a opção [Nota Para Doação de Troco] e clique na mesma.

![](/images/2022/12/Config-Formula-05.png)

Clique em [Editar] e insira a fórmula no campo destacado no meio da tela. Finalize clicando em [Confirma]. Acesse a fórmula clicando [AQUI!](https://docs.datainfo.inf.br/wp-content/uploads/2022/12/Formula-Troco-Solidario.txt)

![](/images/2022/12/Config-Formula-06.png)

# **Utilização**

## Registro do Troco Solidário

No Totali PoS, siga o fluxo normal de uma operação de venda, informando os itens e clicando em [F12 Finaliza]. Na tela de [Meio de Pagamento], selecione [R – Dinheiro].

![](/images/2022/12/Operacao-Troco-Solidario-01.png)

Em [Valor], informe o valor em papel-moeda recebido do cliente clique em [Confirma].

![](/images/2022/12/Operacao-Troco-Solidario-02.png)

Em [Valor para Doação], informe o valor que o cliente deseja doar e clique em [Confirma]. Pressione [ESC] para finalizar a operação sem doação de troco.

![](/images/2022/12/Operacao-Troco-Solidario-03.png)

![](/images/2022/12/Operacao-Troco-Solidario-04.png)

No final da operação, será impresso a NFC-e segui do comprovante da doação com o nome da entidade beneficiada.

![](/images/2022/12/Comprovante-Dep-CC-Troco.png)

Na tela do cadastro de cliente no Backoffice, é possível acompanhar o valor acumulado, acessando a aba [Conta Corrente > Saldo] em Principal > Parceiros > Cadastro.

![](/images/2022/12/Conta-Corrente-da-Entidade.png)

## Retirada do Valor da Conta Corrente

## Commerce Web

A Receber > Conta Corrente > Retirada

Informe os dados da entidade, o valor a ser retirado e clique em [Confirmar]

- Conta Corrente: Selecione a Conta Corrente referente à doação;
- Parceiro: Informe os dados da entidade;
- Valor: Informe o valor da retirada que pode ser parcial ou total;
- Documento: Obrigatório informar. Pode ser preenchido com letras ou números;
- Complemento: Livre. Pode ser preenchido com letras ou números;

![](/images/2022/12/Commerce-Web-Retirada-de-CC-01.png)

![](/images/2021/09/LogoGesti.png) [2022073397](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022073397)
