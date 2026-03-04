---
title: BRConselhos – Habilitação de Confirmação de Dados na Impressão Direta de Boletos
date: '2025-01-27'
description: Descrição O serviço online de emissão de boletos para os inscritos, possui
  recursos de configurações que permite exibir os débitos dos inscritos para que este
  consiga emitir boletos ou imprimir uma segunda via. Neste artigo destacaremos a
  habilitação do recurso de confirmação de dados, na qual o inscrito CPF ou CNPJ ou
  ambos, precisa confirmar … Ler mais
categories:
- Serviços Online
tags:
- Boletos
- Confirmação de Dados
- Emissão boletos
slug: brconselhos-habilitacao-de-confirmacao-de-dados-na-impressao-direta-de-boletos
featured_image: ''
---

## **Descrição**

O serviço online de emissão de boletos para os inscritos, possui recursos de configurações que permite exibir os débitos dos inscritos para que este consiga emitir boletos ou imprimir uma segunda via. Neste artigo destacaremos a habilitação do recurso de confirmação de dados, na qual o inscrito CPF ou CNPJ ou ambos, precisa confirmar alguns dados cadastrais para acessar os boletos.

## **Parâmetros**

Com acesso administrador do sistema, em Interno > Parâmetros > Financeiro > clique em Parâmetros do módulo Financeiro.

Na tela que se abre, vá até o agrupamento de Impressão de boletos pelo site, onde duas configurações relacionadas a confirmação de dados podem ser aplicadas:

![](/images/2025/01/2025-01-27_12h07_42-1.png)

### **Habilitar a Confirmação de Dados**

Qualquer valor diferente de Nenhum, já habilita a confirmação de dados, tendo a possibilidade de habilitar apenas para CPF, apenas CNPJ ou para ambos.

### **Adicionando Documentação de Ajuda**

No campo Url de ajuda login boleto, o conselho consegue vincular links de documentação de ajuda, ou links de documentação no site do conselho, que entenda ser pertinente para a confirmação de dados.

## **Passo a passo**

No acesso ao link direto de emissão de boletos (*url_do_sistema_do_conselho/login/LoginBoleto.aspx*), uma novo step de confirmação de dados passa a ser exibido.

![](/images/2025/01/2025-01-27_14h02_54.png)

Ao se identificar com um CPF e entrar, o step de confirmação de dados, exige as informações de Data de Nascimento; O primeiro nome de uma filiação; E-mail cadastrado e Cidade de residência.

Caso algum dos dados de confirmação exigidos para CPFs, não tenha informação no sistema para o CPF em questão, o dado não é exibido.

Caso a configuração possua uma Url de ajuda vinculada o texto ‘Esta com problemas para acessar? Clique aqui para obter ajuda’ é exibido.

![](/images/2025/01/2025-01-27_14h10_20.png)

Ao se identificar com um CNPJ e entrar, o step de confirmação de dados, exige as informações de Data de Fundação e Cidade da Pessoa Jurídica.

Caso algum dos dados de confirmação exigidos para CNPJs, não tenha informação no sistema para o CNPJ em questão, o dado não é exibido.

![](/images/2025/01/2025-01-27_14h34_00.png)

Ao concluir a confirmação de dados, o inscrito CPF ou CNPJ é direcionado para a tela de impressão de boletos.

![](/images/2025/01/2025-01-27_14h53_39.png)

## **Informação Adicional**

Para mais informações relacionadas a tela de impressão direta de boletos, consulte a documentação a seguir.

> [BRConselhos – Financeiro – Configurações Serviço de Emissão de Boletos](/blog/brc/br-conselhos/servicos-online/brconselhos-financeiro-configuracoes-servico-de-emissao-de-boletos.md)

* Obs.: Este manual foi desenvolvido utilizando as configurações de interface padrão do sistema BRConselhos, sendo assim esta interface poderá apresentar diferenças na quantidade e nomenclatura de campos para determinados conselhos.*
