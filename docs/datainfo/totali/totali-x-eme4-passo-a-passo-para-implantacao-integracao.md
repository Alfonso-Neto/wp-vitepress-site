---
title: EME4 – Totali x EME4 – Passo a Passo para Implantação/Integração
date: '2019-03-05'
description: Passo a passo para implantação/integração Totali x EME4. Links Complementares
  Importação de Nota Fiscal do TOTALI para o EME4 Integração EME4 e Totali
categories:
- EME4
- Totali
tags:
- Integrações
slug: totali-x-eme4-passo-a-passo-para-implantacao-integracao
featured_image: ''
---

Passo a passo para implantação/integração Totali x EME4.

**Links Complementares**

> [Importação de Nota Fiscal do TOTALI para o EME4](https://docs.datainfo.inf.br/importacao-de-nota-fiscal-do-totalkpara-o-eme4/)

> [Integração EME4 e Totali](/blog/totali/totali-checkout/integracao-eme4-e-totali.md)

    Gerar uma carga completa de todos os dados necessários para funcionamento da Integração.

![](/images/2019/03/passo_8_lucas.png)

9. [EME4 – Integração Pedidos com Totali](/blog/eme4/vendas-integracao-pedidos-com-totali.md)

10. Criar um Tipo de Cobrança com o código [-1] – “Recebe Caixa”

      Para documentos com pagamento a vista a Totali envia o campo TIPOCOBRANCAPAGAMENTO na TIMU_LIQUIDACAODOCTO como -1 por padrão e é necessário que tenha esse código criado na tabela M3_TIPCOB do EME4 para integrar corretamente.

![](/images/2019/03/passo_11_lucas_a.png) ![](/images/2019/03/passo_11_lucas_b.png)

11. Na Totali o campo de unidade possui apenas 2 posições.

      Por isso para a integrar o documento da TIMU, o EME4 utiliza o campo “Unidade SPED” para integrar.

      Esse campo deve ser informado com as duas primeiras caracteres do campo “Código” da unidade, se não for informado a Unidade SPED vai dar erro dizendo que não encontrou a unidade.

![](/images/2019/03/passo_12_lucas.png)

12. Criar séries de documento no TTConfig conforme as séries existentes no EME4 (primeiramente na totali, depois na EME4 – tem que ser revisado)

13. Ativar integração EME4 no WSMiddleware

      Para iniciar integração entre EME4 e Totali é necessário ativar a integração no WSMiddleware dentro da aba “Integração no WSMiddleware” conforme imagem abaixo:

![](/images/2019/03/passo_14_lucas.png)

14.  [Totali Commerce Backoffice – Configuração e Importação de Dados do EME4](https://docs.datainfo.inf.br/totali-commerce-backoffice-configuracao-e-importacao-de-dados-do-eme4/)

15. [Totali Commerce Backoffice – Cadastro Usuários, Permissões e Papéis](https://docs.datainfo.inf.br/totali-commerce-backoffice-usuarios-permissoes-e-papeis-cadastro/)

16. [Totali Middleware – Integração Nativa Totali x EME4 – Configuração](/blog/totali/totali-middleware/totali-middleware-integracao-nativa-totali-x-eme4-configuracao.md)

17. Cadastrar os parâmetros de integração no Commerceweb

      É necessário que sejam criados esses parâmetros, caso contrário o Middleware não irá fazer a integração.

      Acesse a tela de **Parâmetros de Configuração de Sistema**, clique no botão de adicionar e insira os parâmetros a seguir.

![](/images/2019/03/passo_3_lucas_a.png)

Parâmetros de exportação para o EME4:

1. **IPO_EXP_EME4 – Varejo**

   Criar o parâmetro Tipo de exportação EME4, para a maioria dos clientes será criado como V – VAREJO

   ![](/images/2019/03/passo_3_lucas_b-1.png)
2. **DAT_PRI_MOV_EXP_EME4**

   Criar parâmetro de primeiro movimento a ser considerado na exportação para EME4, normalmente é colocado a data que for iniciado a integração

   ![](/images/2019/03/passo_3_lucas_c-1.png)
3. FIL_FUNC_EXP_EME4

   Criar o parâmetro Filial de alocação do funcionário

   ![](/images/2019/03/passo_3_lucas_d-1.png)

Parâmetros de integração de pedidos via webservice EME4 x Totali

1. **USA_ORDER_DESK_WEB**

   Para integração dos pedido do EME4 para a Totali via WebService é necessário ativar o parâmetro **USA_ORDER_DESK_WEB.**

   ![](/images/2019/03/passo_3_lucas_e-1.png)
2. **EXP_NUMDAV_EME4**

   Para que o número do pedido seja exportado da Totali para o EME4 na TIMU é necessário ativar o parâmetro **EXP_NUMDAV_EME4![](/images/2019/03/passo_3_lucas_F.png)**

18. [Integração Externa – Integração Banco de Dados – Importação Banco de Dados – TIMUS](/blog/eme4/integracao-externa-integracao-banco-de-dados-importacao-banco-de-dados-timus.md)

> **Acesse também a [Planilha Checklist de Parametrização da Integração EME4 x Totali](https://docs.google.com/spreadsheets/d/1MZrFpeSk7FNXccMQfdjSTuePOsCfWtaub2v4fBwtK14/edit?usp=sharing), para manter controle da sua progressão.**
