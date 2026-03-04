---
title: Totali Backoffice – Cadastro de Parceiros – Contribuinte de ICMS
date: '2024-05-15'
description: Totali Commerce – Versão 6.6 r0 Novos cadastros de parceiros do
  tipo [Consumidor Final] com Inscrição Estadual podem ser marcados ou não como contribuintes
  de icms. Essa opção permite emitir nota fiscal para cliente com IE mas que não é
  contribuinte. Anteriormente, todo parceiro com IE era, automaticamente contribuinte.
categories:
- Documentação
- Totali Backoffice
tags:
- Contribuinte de ICMS
slug: totali-backoffice-cadastro-de-parceiros-contribuinte-de-icms
featured_image: ''
---

**Totali Commerce – Versão 6.6 r0**

Novos cadastros de parceiros do tipo [Consumidor Final] com Inscrição Estadual podem ser marcados ou não como contribuintes de icms. Essa opção permite emitir nota fiscal para cliente com IE mas que não é contribuinte. Anteriormente, todo parceiro com IE era, automaticamente contribuinte.

# Backoffice

Principal > Parceiro > Cadastro

Serão consideradas as seguintes regras para que o novo campo seja visível na tela [Cadastro de Parceiros]:

- Cliente Pessoa Jurídica ou Pessoa Física com Inscrição Estadual e definido como Consumidor Final, a opção [Contribuinte de ICMS] estará visível em tela para marcar e desmarcar.

![](/images/2024/05/Contribuinte01.png)

![](/images/2024/05/Contribuinte02.png)

- Cliente Pessoa Física com RG (IDENTIDADE) e definido como Consumidor Final, a opção [Contribuinte de ICMS] não estará visível em tela.

![](/images/2024/05/Contribuinte03.png)

- Cliente Pessoa Jurídica ou Pessoa Física com Inscrição Estadual e definido como Revenda, a opção [Contribuinte de ICMS] será marca automaticamente, não permitindo ser desmarcada.

![](/images/2024/05/Contribuinte04.png)

# Totali PoS

As mesmas regras valem para quando o cadastro do parceiro for feito através do Totali PoS. Ao informar um documento novo e clicar em [Incluir],  o usuário definirá que o tipo de parceiro e isso refletirá na forma que esse cadastro será gravado na retaguarda.

LEMBRETE: Novos cadastros feitos pelo Totali PoS só são gravados na retaguarda se for efetuada uma operação de venda em seguida.

- Se informar um documento do tipo [CPF] o cadastro será gravado sem a opção [Contribuinte de ICMS];

![](/images/2024/05/Parceiro-Novo-PoS-01-1.png)

- Se informar um documento do tipo [CNPJ] é possível informar se é contribuinte de ICMS e se é Consumidor Final ou Revenda. Isso determina como o cadastro será gravado na retaguarda.

![](/images/2024/05/Parceiro-Novo-PoS-02.png)

![](/images/2021/09/LogoGesti.png) [20230711330](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=20230711330)
