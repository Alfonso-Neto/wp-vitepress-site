---
title: Totali Order – Lucratividade, comissão e curvaABC no DAV
date: '2022-07-08'
description: 'Totali Order. Exibir o percentual de lucratividade do itens e valor
  da comissão no grid do DAV. Necessário que a base esteja na versão 6.1D r1 do Totali
  Commerce. Foram adicionadas três novas colunas na aba [Item] do DAV: Curva ABC (sempre
  ativa), [% Markup(M)] e [Comissão(C)]. As duas últimas dependem de permissão e ativação
  de … Ler mais'
categories:
- Totali Order
tags:
- comissão e curvaABC no DAV
- Lucratividade
slug: totali-order-lucratividade-comissao-e-curvaabc-no-dav
featured_image: ''
---

**Totali Order.** Exibir o percentual de lucratividade do itens e valor da comissão no grid do DAV. Necessário que a base esteja na versão 6.1D r1 do Totali Commerce.

Foram adicionadas três novas colunas na aba [Item] do DAV: Curva ABC (sempre ativa), [% Markup(M)] e [Comissão(C)]. As duas últimas dependem de permissão e ativação de parâmetro respectivamente.

# **Configuração**

## **Totali Backoffice**

Principal > Usuários > Cadastro

Marcar a permissão 0112 – Visualizar lucratividade. Com essa permissão ativa, será possível visualizar na aba [Itens] do DAV, a coluna [% Markup (M)] onde consta o percentual de lucro do item.

![](/images/2022/07/Cadastro-de-Usuario.png)

## **Totali Commerce Web**

Configurações > Parâmetros > Parâmetros Gerais

Habilitar o parâmetro [EXIBE_LUC_GRIDIOR – Apresenta no Grid de Itens do DAV Informações de Lucratividade?].

Com esse parâmetro ativo e a permissão 0112 citada acima combinados, serão exibidas as colunas % Markup(M) e Comissão(C) na aba [Item] do DAV. A coluna [Curva ABC(C)] é permanente, independentemente das configurações citadas.

![](/images/2022/07/Parametro-Lucratividade.png)

## **Totali Order**

Preferências > Configurações

Marcar a opção [Gravação concomitante] para que o item inserido seja gravado automaticamente e desse modo, permitindo que o cálculo seja realizado.

![](/images/2022/07/Gravacao-concomitante.png)

#

# **Utilização**

Após realizar as configurações, iniciar um novo DAV, adicionar um novo item e quantidade para ter acesso à nova funcionalidade. Inicialmente, as colunas citadas estarão posicionadas no final do grid, sendo possível arrastá-las e posicioná-las de acordo com a preferência do usuário.

![](/images/2022/07/Colunas-Novas.png)

![](/images/2021/09/LogoGesti.png) [2022035244](https://gesti.eme4.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2022035244)
