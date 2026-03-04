---
title: BRConselhos – Requerimentos de ART
date: '2025-08-07'
description: Introdução Este manual tem como objetivo orientar sobre o preenchimento
  do requerimento do tipo ART – Anotação de Responsabilidade Técnica de Projeto, incluindo
  as funcionalidades relacionadas ao preenchimento automático de CEP, CPF/CNPJ e endereços.
  Acesso ao Requerimento A funcionalidade de anotação de responsabilidade técnica
  no BRConselhos, permite configurar um requerimento online, onde os profissionais
  e … Ler mais
categories:
- BR Conselhos
tags:
- ART
- CEP
- CPF/CNPJ
- Requerimento
slug: brconselhos-requerimento-de-art
featured_image: ''
---

# Introdução

Este manual tem como objetivo orientar sobre o preenchimento do requerimento do tipo ART – Anotação de Responsabilidade Técnica de Projeto, incluindo as funcionalidades relacionadas ao preenchimento automático de CEP, CPF/CNPJ e endereços.

# **Acesso ao Requerimento**

A funcionalidade de anotação de responsabilidade técnica no BRConselhos, permite configurar um requerimento online, onde os profissionais e empresas podem solicitar ao conselho Anotações de Responsabilidade Técnicas (ARTs), selecionando uma atividade pré cadastrada e informando os dados da pessoa jurídica contratante.

Para solicitar um ART, o inscrito precisa estar devidamente cadastrado no sistema, com a inscrição Ativa, com usuário (CPF/CNPJ) e senha, e adimplente com o conselho, para então acessar o site de serviços online no site do conselho. Na sequência localiza o serviço de anotação de responsabilidade técnica, preenche os dados e anexa os documentos solicitados quando houver, o sistema gera um protocolo interno para o atendimento do conselho.

Caso a atividade informada, aprova automaticamente o requerimento, o atendimento não tem a necessidade de aprovar o ART, bastando enviar o boleto para o inscrito, caso contrário, o atendimento analisa a solicitação, aprova e encaminha o boleto por e-mail ao inscrito.

O inscrito paga a taxa, quando o sistema da baixa no pagamento, gera o documento de ART automaticamente e disponibiliza ao inscrito para baixar nos serviços online, bastando o inscrito acessar a página de serviços online, clicar em Meus Requerimentos e clicar duas vezes no requerimento que gerou.

# Configuração

## **Cadastro do Número Sequêncial de ART**

No módulo Cadastro > Números de ART/CRT, configure uma sequência numérica para os ARTs, permitindo configurar uma sequência geral, ou para uma categoria e tipo de inscrições específicas, período e outros.

!!! A numeração configurada nessa tela, é a numeração que o ART vai assumir no sistema e replicar para os documentos.

![](/images/2024/01/2024-01-23_10h23_03.png)

## **Cadastro e Manutenção das Atividades Desenvolvidas**

No módulo Cadastro > Atividades profissionais, configure as possíveis atividades que o profissional pode selecionar, permitindo configurar a descrição da atividade, se exige detalhamento da atividade ao inscrito e se a atividade aprova automaticamente o requerimento, sem necessidade de análise do atendimento do conselho.

![](/images/2024/01/2024-01-23_10h33_23.png)

## **Cadastro no Vinculo Profissional e Taxas**

Para realizar a emissão de ART é necessário preencher as informações em **Protocolo>Modelos de Requerimento> Selecione “Anotação de Responsabilidade Técnica**

Preencha essas informações abaixo

![](/images/2025/08/2026-02-19_10h26_18.png)

Com relação as taxas deixe esta opção habilitada![](/images/2025/08/2026-02-19_10h27_23.png)

Além disso o modelo de certidão tem que estar preenchido também

![](/images/2025/08/2026-02-19_10h28_54.png)

Também sendo necessário configurar em **Protocolo>Tipos de Modelo de Requerimento>ARTs**e habilitar Certidão Online.

![](/images/2025/08/2026-02-19_10h30_57.png)

# Utilização

## **Gerando o Requerimento**

No acesso aos serviços online, o inscrito fará login com o usuário e senha cadastrados no sistema, caso tenha esquecido a senha, utiliza os mecanismos de recuperação de senha clicando em *Esqueci minha senha.*

![](/images/2024/01/Imagem1-1.png)

Acessando os serviços online, basta selecionar o requerimento desejado, no nosso caso, ARTs de Projeto.

![](/images/2024/01/2024-01-23_10h40_29.png)

Na tela que se abre, confirme os dados clicando no botão Avançar.

![](/images/2024/01/2024-01-23_10h44_18-1.png)

Na próxima tela, selecione a atividade e informe a descrição da atividade caso a atividade exija detalhamento.

![](/images/2024/01/2024-01-23_10h51_03.png)

## Comportamento do Campo CPF/CNPJ

Quando o CPF ou CNPJ informado existe uma única vez no sistema:
1. Informe o CPF ou CNPJ.
2. O sistema preencherá automaticamente os dados da pessoa ou empresa vinculada.

![](/images/2024/01/2024-01-23_10h53_36.png)

Quando o mesmo CPF/CNPJ está cadastrado mais de uma vez (ex.: Pessoa Física e Jurídica distintas):
1. Informe o CPF ou CNPJ.
2. O sistema detectará múltiplos registros e abrirá automaticamente uma tela de seleção.
3. A tela apresentará as colunas:
– Nome
– Nome Abreviado (Fantasia)
– Registro no Conselho
– Município
4. Selecione o registro correspondente ao contratante da ART.

![](/images/2025/07/2025-07-29_15h52_25.png)

Após a seleção, os dados da pessoa escolhida serão preenchidos nos campos do requerimento.

Caso, ao informar o CPF/CNPJ, o contratante ainda não possua cadastro no conselho o sistema habilita campos para informar a razão social e endereço do contratante

![](/images/2024/01/2024-01-23_10h55_52.png)

## Comportamento do Campo CEP

### Funcionamento da Base de CEPs

O preenchimento automático de endereço a partir do CEP depende diretamente da base de localidades cadastradas no BRConselhos.

Ou seja, para que o sistema retorne corretamente os dados de logradouro, bairro, cidade e UF ao digitar um CEP, é necessário que este CEP esteja previamente cadastrado e atualizado na base de dados.

Importante: Caso o CEP digitado não retorne informações ou traga dados incorretos/incompletos, isso significa que ele não está cadastrado corretamente no sistema, ou que há alguma inconsistência no registro da localidade.

A manutenção desta base é fundamental para garantir o funcionamento pleno da funcionalidade de preenchimento automático via CEP.

![](/images/2025/08/2025-08-04_13h56_29.png)

Caso o Conselho tenha contrato com os Correios para fornecimento do arquivo de base de CEPs, realizar a importação conforme documento

<https://docs.datainfo.inf.br/brconselhos-importador-de-ceps/>

### CEP com múltiplos logradouros

Quando o CEP informado possui mais de um logradouro cadastrado:
1. Digite o CEP no campo correspondente.
2. O sistema abrirá uma lista (lookup) com todos os logradouros vinculados ao CEP.
3. Selecione o logradouro correto.
4. Os campos de endereço serão preenchidos automaticamente.
5. Preencha o campo Número (obrigatório) e, se necessário, Complemento.
Importante: Quando o logradouro já está definido, o sistema não permitirá a edição dos campos Logradouro e Bairro, apenas Número e Complemento.

![](/images/2025/07/2025-07-30_10h57_39.png)

### CEP de Localidade

Quando o CEP informado está marcado como CEP de Localidade:
1. Digite o CEP.
2. O sistema identificará que se trata de um CEP de Localidade e deixará os campos:
– Logradouro (obrigatório)
– Número (obrigatório)
– Bairro (obrigatório)
– Complemento (opcional)
abertos para preenchimento manual.

![](/images/2025/07/2025-07-30_10h49_24.png)Importante: O sistema validará o preenchimento dos campos obrigatórios antes de permitir o avanço.

Na próxima tela, caso tenha configurado, o sistema solicita anexar algum documento do serviço, clicando em Selecionar… na coluna Arquivo, anexe o documento em formato PDF e clique em avançar

![](/images/2024/01/2024-01-23_11h01_11.png)

Na próxima tela, o sistema exibe informações do requerimento, como número, situação e outras instruções.

![](/images/2024/01/2024-01-23_11h05_21.png)

# Validação

## **Tratativas do Atendimento**

O atendimento acompanha a fila de protocolos, e nos protocolos de ART de Projeto, clica na opção de vínculo Profissional/ART > clica no registro do ART, na tela que se abre algumas informações da solicitação podem ser consultadas, como informações do contratante, atividades, situação e outras.

![](/images/2024/01/2024-01-23_11h11_54.png)

Estando o inscrito apto a realizar o serviço, basta aprovar o ART alterando a situação para Ativa/Aprovada

![](/images/2024/01/2024-01-23_11h13_51.png)

Estando o ART aprovado, o atendimento acessa a posição financeira do inscrito, localiza a taxa de ART e envia o boleto para o e-mail vinculado ao cadastro do inscrito.

![](/images/2024/01/2024-01-23_11h16_04.png)

Por fim, quando o inscrito pagar o boleto e o retorno bancário registrar esse pagamento, o sistema gera a certidão de ART automaticamente.

### Certidão disponível para consulta

#### No protocolo

![](/images/2024/01/2024-01-23_11h21_31.png)

#### No cadastro do inscrito

![](/images/2024/01/2024-01-23_11h30_24-1.png)

#### No cadastro do PJ contratante

![](/images/2024/01/2024-01-23_11h32_55-1.png)

#### Nos serviços online do inscrito

Clicando no menu superior direito > Meus Requerimentos, com um duplo clique no requerimento desejado, abre a tela com o botão Imprimir Certidão

![](/images/2024/01/2024-01-23_12h08_22-1.png)

#### Na consulta de ARTs

No Cadastro > Consulta de ART’s, o sistema exibe todos os ARTs emitidos pelo sistema

![](/images/2024/01/2024-01-23_12h11_08.png)

# Resumo

Criar um requerimento do tipo ART:
Quando CEP ou CPF/CNPJ não existir na base, será possível cadastrar um novo.
Quando já existir, os dados de correspondência serão preenchidos automaticamente.
Se houver mais de um registro para o CEP ou CPF/CNPJ, o sistema exigirá a seleção de um dos registros, via tela de escolha.

## **Informações Adicionais**

* Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
