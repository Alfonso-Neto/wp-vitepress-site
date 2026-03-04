---
title: BRConselhos – Sincronização de Informações Cadastrais no CNA
date: '2024-10-18'
description: Funcionalidade disponível a partir da versão 03.41.00, e somente para
  OAB.
categories:
- BRC
- BRC Cadastros
tags:
- 03.41.00
slug: brconselhos-sincronizacao-de-informacoes-cadastrais-no-cna
featured_image: ''
---

**Funcionalidade disponível a partir da versão 03.41.00, e somente para OAB.**

## **Descrição**

Este manual foi desenvolvido para orientar sobre as melhorias implementadas na sincronização de dados entre o sistema da BRC e o Cadastro Nacional de Advogados (CNA). Com as novas atualizações, a sincronização agora abrange:

- **Raça/Cor**: O cadastro de pessoas agora passou a sincronizar o campo de etnia/raça/cor do cadastro, sincronizando com o campo raça/cor do CNA, garantindo precisão no log de sincronização.
- **Impedimento**: No módulo *Cadastros > Situações > Motivos*, o campo “Código do Impedimento” foi implementado para sincronizar com o código de impedimento no CNA, o campo possuí máscara de 2 dígitos, e os motivos são enviados corretamente no log de sincronização.
- **Status Financeira**: Implementamos campo de conversão no cadastro de complemento de situação cadastral, que em conjunto com a adimplência no cadastro, sincroniza e alimenta a Situação financeira do advogado no CNA. Assegurando que os códigos corretos sejam enviados, considerando os estados de inadimplência e isenção da pessoa.

Estas melhorias foram desenvolvidas com o objetivo de otimizar a integração dos dados e garantir uma maior precisão nas informações processadas e sincronizadas com o CNA.

## **Parâmetros Gerais**

Em Interno > Parâmetros > Cadastro > Parâmetros Gerais do Cadastro > Integração Conselho Federal > informe os campos: URL integração cadastros, URL apoio, URL integração sociedades e o Token, fornecidos pelo CFOAB:

![](/images/2024/10/1-2.png)

Adicione o serviço “Sincronização de Informações Cadastrais do Conselho Federal. (Execução Imediata)” no módulo Interno > Agendamentos.

![](/images/2024/10/2.png)

## **Informando Raça/Cor**

Acesse o módulo Cadastros > Inscritos > Inf. Pessoais > Campo: Cor/Raça, informe a Etnia da pessoa.

![](/images/2024/10/4.png)

Após concluir o agendamento da tarefa no Log, verifique em Interno > Log Sincronização CF.

O campo CodiRacaCor, deve apresentar o valor correspondente, corretamente.

![](/images/2024/10/5.png)

## **Parâmetros Códigos de Impedimento**

Configure os motivos de situação no BRConselhos, que quando vinculados ao cadastro de um advogado, se convertem em algum impedimento no CNA. Para isso, tome conhecimento dos códigos de impedimentos disponíveis no CNA, para então vincular esses códigos aos motivos de cadastro no BRConselhos.

Acesse Cadastros > Situações > selecione e entre na situação que deseja configurar (exemplo, Descrição: ATIVO, Módulo: Cadastro, Situação: Regular, Categoria: D) > Motivos > selecionar e entrar no motivo (por exemplo: ATUALIZAÇÃO) > no campo “Código”.

![](/images/2024/10/6.png)

## **Informando um motivo de Impedimento**

Acesse Cadastros > Inscritos > Selecione um Inscrito > Funções ou Botão direito do mouse: ‘Alterar Situação…’ e após concluir o agendamento da tarefa no Log, verifique em Interno > Log Sincronização CF.

![](/images/2024/10/7.png)

O campo Impedimentos, deve apresentar o valor cadastrado no campo código (no exemplo 07), corretamente.

![](/images/2024/10/8.png)

## **Parâmetros para o Status Financeiro**

Configure os complementos de situação cadastral que convertem a situação cadastral do advogado em isento no CNA.
Cadastros > Situações > Selecione e entre na situação e na categoria > Complementos > Selecione e entre no complemento > Campo “Converte em Isento no Cadastro Nacional” (conforme regra pode estar Marcado ou Desmarcado).

![](/images/2024/10/9.png)

## **Utilização do Complemento Situação**

Acesse Cadastros > Inscritos > Selecione um Inscrito edite o complemento e verifique o campo Inadimplente > Salve, após concluir o agendamento da tarefa no Log, verifique em Interno > Log Sincronização CF.

![](/images/2024/10/2024-10-18_14h27_01.png)

No Log Sincronização CF, o sistema vai aplicar a seguinte regra:

1. Quando o complemento do cadastro do advogado, estiver com o parâmetro ‘**Converte em Isento no Cadastro Nacional de Advogados **‘ marcado, deve enviar o código 3, se convertendo no status financeiro** Isento** no CNA;

2. Quando o complemento do cadastro do advogado, **NÃO** estiver com o parâmetro ‘** Converte em Isento no Cadastro Nacional de Advogados **‘ marcado e o campo  Inadimplente do cadastro estiver** MARCADO **, deve enviar o código 2, se convertendo no status financeiro** Inadimplente** no CNA;

3. Quando o complemento do cadastro do advogado, **NÃO** estiver com o parâmetro ‘** Converte em Isento no Cadastro Nacional de Advogados **‘ marcado Inadimplente do e o campo  Inadimplente do cadastro estiver** DESMARCADO **, deve enviar o código 1, se convertendo no status financeiro** Adimplente** no CNA;

Essas regras garantem o correto envio dos códigos que podem ser conferidos no campo **CodiStatFina** no Log Sincronização CF, conforme o complemento e adimplência de cada advogado no sistema e sua sincronização com o Cadastro Nacional de Advogados (CNA).

Exemplo do campo CodiStatFina, apresentando o valor 1.

![](/images/2024/10/15-1.png)

## **Informações Adicionais**

* Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
