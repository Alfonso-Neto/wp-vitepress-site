---
title: Checkout PAF-ECF – Documento de Liberação da Versão
date: '2023-11-22'
description: 'Data Liberação: 17/05/2024 Autoria: Departamento de Qualidade de Software
  Empresa: Totali Sistemas Ltda. www.totali.inf.br'
categories:
- Download Versões
- Totali
- Totali Checkout PAF-ECF
tags: []
slug: checkout-paf-ecf-documento-de-liberacao-da-versao
featured_image: ''
---

Data Liberação: 17/05/2024

Autoria: Departamento de Qualidade de Software

Empresa: Totali Sistemas Ltda.

[www.totali.inf.br](https://www.totali.inf.br/)

---

# Informativo

Essa versão está devidamente homologada para utilização do PAF-ECF na ER versão 02.06, estando de acordo com os requisitos estabelecidos em legislação e registrado junto a Secretaria da Fazenda do Estado de Santa Catarina. Para utilizar as customizações dessa versão, a retaguarda do Totali Commerce deverá, obrigatoriamente, estar migrada para a versão 5.7E ou superior.

É necessário que seja efetuada a atualização primeiramente na “Base Treino” e somente depois de uma “bateria de testes”, deverá ser realizada a atualização na “Base Oficial”, evitando impactos negativos no momento da migração.

```
CHAVE DE ACESSO: U-66.275.022
```

---

# Totali Checkout PAF-ECF

## **Versão 5.8C r20**

### **Novidades e Correções**

- Criada no Erp um nova tag para indicar o tipo de pessoa fisica/jurídica. Ticket 202405/3310.

### **DownloadInstalador**

<https://files.totall.com.br/instaladores/Lite-Checkout/58Cr00_Checkout_PAFECF_instalador.zip>

### **DownloadAtualizador**

<https://files.totall.com.br/instaladores/Lite-Checkout/58Cr20_Checkout_PAFECF_atualizar.zip>

### **DownloadDLL PAFECF pg16**

<https://files.totall.com.br/instaladores/Lite-Checkout/DLL_PAFECF_PG16/PAFECF.zip>

---

# Histórico de Versões

Correções e implementações acumuladas em cada versão/release.

## **Versão 5.8C r20**

- Criada no Erp um nova tag para indicar o tipo de pessoa fisica/jurídica. Ticket 202405/3310.

## **Versão 5.8C r19**

- Ajustado o cálculo dos tributos aproximados na nota avulsa não estava setando a natureza corretamente. Ticket 202403/6817.

## **Versão 5.8C r18**

- Ajuste para atender a questão da emissão de notas de venda com itens 040 e 020 e que devem sair com CSOSN 102 e estavam saindo com CSOSN 103. Criando parâmetro “ACEITA_CSOSN_103” que deve ser configurado conforme [documentação](/blog/sem-categoria/totali-commerce-utiliza-csosn-103-isencao-do-icms-no-simples-nacional-para-faixa-de-receita-bruta.md).

## **Versão 5.8C r18**

- Ajuste para atender a questão da emissão de notas de venda com itens 040 e 020 e que devem sair com CSOSN 102 e estavam saindo com CSOSN 103. Criando parâmetro “ACEITA_CSOSN_103” que deve ser configurado conforme [documentação](/blog/sem-categoria/totali-commerce-utiliza-csosn-103-isencao-do-icms-no-simples-nacional-para-faixa-de-receita-bruta.md).

## **Versão 5.8C r17**

- Ajuste na devolução de compras onde o Checkout fazia uma validação para não permitir devolver itens sem os valores de substituição tributaria informados, quando a compra tem o CST 10.
- Ajustes na devolução de compra para selecionar o diferimento dos campos VLRDIFICM, PERDIFICM. O mesmo ajuste envolve devolução de transferências entre filais.
