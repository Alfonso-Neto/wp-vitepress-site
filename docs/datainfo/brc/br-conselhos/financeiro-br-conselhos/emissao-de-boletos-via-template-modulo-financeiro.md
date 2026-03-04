---
title: BRConselhos – Financeiro – Emissão de boletos via template
date: '2024-01-16'
description: Funcionalidade disponível a partir da versão 03.38.00.
categories:
- BR Conselhos
- BRC
- Financeiro
tags: []
slug: emissao-de-boletos-via-template-modulo-financeiro
featured_image: ''
---

#### Funcionalidade disponível a partir da versão 03.38.00.

#### **Descrição**

Possibilidade de emitir boleto através de template.

#### **Parâmetros**

Para utilizar template no boleto é necessário:

1. Criar ou Importar o template;
2. Conferir o template;
3. Configurar o leiaute do boleto;
4. Parametrizar a carteira de cobrança.

***1º parâmetro – Criar ou Importar template:*

1. 1 Criar template

Acesse o módulo ‘**Interno**‘ > na página ‘**Template**‘ e clique em ‘**Novo**‘.

![](/images/2024/01/2024-01-10_17h20_02.png)

O novo template deve utilizar a interface ‘ContaReceberMovimentoEmissao’, esta contém os dados necessários para emissão do boleto (Valores, vencimento, nossonumero e etc).
Realize a configuração do design do template como achar necessário.

1. 2 Importar template

Acesse o módulo ‘**Interno**‘ > na página ‘**Import/Export Template**‘ e clique no botão ‘**Novo**‘.

![](/images/2024/01/2024-01-09_15h56_17.png)

2. No campo ‘**Arquivo**‘ selecionar o template desejado (deve ser .zip).

![](/images/2024/01/2024-01-09_16h08_27-1.png)

3. Selecionar o botão ‘**Enviar arquivo**‘.

![](/images/2024/01/2024-01-09_16h18_46.png)

4. Para finalizar a importação, clique em ‘**Salvar**‘.

####

***2º parâmetro – Conferir template:***

Acesse o módulo ‘**Interno**‘:

5. Clique na página ‘**Templates**‘ e localize o template importado, conferir se a Interface do template importado está correta, sendo ‘*ContaReceberMovimentoEmissao*‘.

![](/images/2024/01/2024-01-09_16h25_20.png)

6. Foi criada a função ‘InstrucoesContaReceber’ para possibilitar a emissão das instruções bancárias no boleto template.
Para utilizar a função, deve-se passar apenas um parâmetro contendo o ID do ContaReceber, então o sistema irá buscar as instruções vinculadas ao débito.

Exemplo: No módulo ‘**Interno**‘ > na página ‘**Templates**‘ > abrir o template desejado > coleção ‘**Textos processados**‘ > Adicionar a função ‘**InstrucoesContaReceber**‘ > na tela que se abre acessar a coleção ‘**Texto Processado**‘ e no campo ‘**Texto**‘ adicione ‘**[##InstrucoesContaReceber({ContaReceber.ID})]**‘.

![](/images/2024/01/2024-01-11_14h33_29.png)

![](/images/2024/01/2024-01-11_14h35_03.png)

***3º parâmetro – Configurar o leiaute do boleto:*

Acesse o módulo ‘**Financeiro**‘ > na página ‘**Cadastros básicos**‘ > aba ‘**Leiaute boleto**‘.

7. Clique no botão ‘**Novo**‘.

![](/images/2024/01/2024-01-10_14h11_44.png)

8. No campo ‘**Tipo**‘, selecionar ‘**Template**‘, habilitará o campo ‘**Template**‘, deverá ser selecionado o template que foi importado.

![](/images/2024/01/2024-01-10_14h34_01-1.png)

9. Acesse a coleção ‘**Carteira de Cobrança**‘ > clique no botão ‘**Novo**‘ ou com duplo clique do mouse abra uma conta já cadastrada.

![](/images/2024/01/2024-01-10_17h39_49.png)

***4º parâmetro – Parametrizar Carteiras de cobrança:*

10. Acesse o módulo ‘**Financeiro**‘ > na página ‘**Informações bancárias**‘ > na aba ‘**Carteiras de cobrança**‘ > clique no botão ‘**Novo**‘ ou com duplo clique do mouse abra uma carteira de cobrança já cadastrada.

![](/images/2024/01/2024-01-10_14h40_11-1.png)

11. Na carteira de cobrança o campo ‘**Emite boleto**‘ deve estar marcado, então, habilitará o campo ‘**Layout**‘  que deverá ser preenchido com a opção cadastrada no Leiaute do boleto.

![](/images/2024/01/2024-01-10_14h45_46-1-1.png)

#### **Passo a passo**

Acesse o módulo ‘**Financeiro**‘:

12. Clique em qualquer página que emita boleto, por exemplo: Cobrança, Renegociação Simplificada, Contas a receber, Emissões pelos ‘Serviços Online’, Requerimentos, Posição Financeira.

Vamos usar como exemplo a página ‘**Posição Financeira**‘, porém a usabilidade da emissão do boleto via template é a mesma para todas.

13. Na página ‘**Posição Financeira**‘, realize filtro, selecione o Sacado e clique no botão ‘**Imprimir Boleto**‘.

![](/images/2024/01/2024-01-10_15h14_53.png)

14. Selecionar a Carteira de cobrança que foi configurado e clicar no botão ‘**Gerar**‘.

![](/images/2024/01/2024-01-10_15h48_41.png)

Gerou boleto via template corretamente.

![](/images/2024/01/2024-01-10_16h11_43-1.png)

#### **Vídeo demonstrativo**

[<https://docs.datainfo.inf.br/wp-content/uploads/2024/01/2024-01-10_16h20_34-1.mp4>](https://docs.datainfo.inf.br/wp-content/uploads/2024/01/2024-01-10_16h20_34-1.mp4?_=5)

* Obs.: este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
