---
title: Totali Order Web – Imprimir DAV/Pré-venda Automaticamente em Impressora
  Não Fiscal
date: '2023-10-13'
description: Totali Order Web Esta implementação destina-se a atender segmentos do
  varejo como cafeterias, bares, restaurantes e similares onde o consumo é feito através
  de comandas numeradas ou através do nome inserido no momento do pedido para posterior
  pagamento no caixa. IMPORTANTE:  A impressão automática do DAV/Pré-Venda é somente
  para impressoras Não Fiscais.
categories:
- Totali
- Totali Order Web
tags:
- Imprimir DAV Automaticamente
slug: totali-order-web-imprimir-dav-pre-venda-automaticamente-em-impressora-nao-fiscal
featured_image: ''
---

**Totali Order Web**

Esta implementação destina-se a atender segmentos do varejo como cafeterias, bares, restaurantes e similares onde o consumo é feito através de comandas numeradas ou através do nome inserido no momento do pedido para posterior pagamento no caixa.

**IMPORTANTE:  A impressão automática do DAV/Pré-Venda é somente para impressoras Não Fiscais.**

# **Configuração**

## Totali Commerce Web

Configurações > Parâmetros > Parâmetros Gerais ou Parâmetros por Filial

Ativar o parâmetro **[‘IMP_AUTO_DAV_GRAVAR‘ – Imprimir automaticamente o DAV/Pré-Venda após a gravação no OrderWeb?**]  para que, ao finalizar o DAV, seja feita, automaticamente, a impressão dos itens na impressora não fiscal.

Ativar o parâmetro **[‘IMP_ITENS_NOVOS_DAV‘ – Imprimir somente os itens novos inseridos no DAV/Pré-Venda do OrderWeb?**]  para que, ao abrir um DAV aberto e inserir novos itens, seja feita a impressão automática** apenas** dos novos itens.

**IMPORTANTE: Se um DAV for aberto e não forem inseridos novos itens, não imprimirá novamente.**

![](/images/2023/10/Parametro-IMP_AUTO_DAV_GRAVAR.png)

![](/images/2023/10/Parametro-IMP_ITENS_NOVOS_DAV.png)

## Totali PoS

F5 Funções> F8 Outros> Configurações de fórmulas

![](/images/2023/10/Configuracoes-de-formulas-01.png)

![](/images/2023/10/Configuracoes-de-formulas-04.png)

Acesse [Imprime DAV], clique em [F4 Editar] e insira a fórmula abaixo. Clique em [F7 Aplicar], insira a chave e confirme a gravação.

![](/images/2023/10/Configuracoes-de-formulas-02-1-1024x515.png)

![](/images/2023/10/Configuracoes-de-formulas-03.png)

```sql
SELECT ‘PRÉ-VENDA ‘ || CAST(MAX(TAB.Trn_id) as VARCHAR(20)) ||

case when (TAB.doc_codigoidentificacao is not null) and (TRIM(TAB.doc_codigoidentificacao) > ”) THEN

‘<LF>’ ||

‘ID ‘ || MAX(TAB.doc_codigoidentificacao)

  else ”

end ||

‘<LF>’ ||

‘REFERENCIA-PRODUTO-QUANTIDADE’ ||

‘<LF>’ ||

REPLACE(REPLACE(REPLACE(REPLACE( CAST(array_agg(tab.TXTOBS) AS VARCHAR(4000)) ,'”‘, ”) ,'{‘, ”) ,’}’, ”) ,’>,’, ‘>’)

FROM (select

Transacao.Trn_id, Documento.doc_codigoidentificacao,

Produto.Pro_Referenciabasica || ‘-‘ || left(Produto.Pro_Nome,20) ||’-‘||DocumentoItem.DocIte_quantidade || ‘<LF>’ AS TXTOBS

FROM Transacao INNER JOIN Documento ON Transacao.Trn_ID = Documento.Doc_TrnId

INNER JOIN DocumentoItem ON DocumentoItem.Doc_Id = Documento.Doc_Id

INNER JOIN Produto ON Produto.Pro_Id = DocumentoItem.DocIte_ProId

WHERE Transacao.Trn_id = $1

AND DocumentoItem.DocIte_Impresso in ( ‘false’, $2 )

) TAB
```

group by TAB.Trn_id, TAB.doc_codigoidentificacao

# **Utilização**

## Totali Order

Inicie um novo DAV informando a identificação do cliente através do número da comanda ou de forma manual, adicionando, por exemplo, o nome do cliente, precedido **SEMPRE**, nos dois casos, da expressão “ID” + Número da Comanda ou “ID” + Nome do cliente.

Ex: ID22 ou IDGUILHERME.

![](/images/2023/10/DAV_ID_Impresso-01.png)

Em seguida, insira os itens do DAV e clique em [Finaliza]. O DAV será impresso automaticamente.

![](/images/2023/10/DAV_ID_Impresso-02.png)

![](/images/2023/10/DAV_ID_Impresso-03.png)

Para inserir novos itens no DAV, clique em [F7 Pré-Venda] e digite a identificação do cliente na [Busca].

![](/images/2023/10/DAV_ID_Impresso-04.png)

Selecione e abra o DAV, insira os novos itens e clique em [Finaliza]. Uma nova impressão será feita contendo somente os novos itens adicionados.

![](/images/2023/10/DAV_ID_Impresso-05-1024x572.png)

![](/images/2023/10/DAV_ID_Impresso-06.png)

# **Utilização**

## Totali PoS

Faça o resgate do DAV acessando [F7 Pré-Venda], digitando o ID + número da comanda ou ID + nome do cliente, selecione o DAV e clique em [F12 Confirma].

![](/images/2023/10/Resgata-DAV_ID_PoS-01.png)

Confira o itens e clique em [F12 Confirma].

![](/images/2023/10/Resgata-DAV_ID_PoS-02.png)

Finalize a operação clicando em [F12 Confirma].

![](/images/2023/10/Resgata-DAV_ID_PoS-03.png)

![](/images/2023/10/Resgata-DAV_ID_PoS-04.png)

<https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2023069535>![](/images/2021/09/LogoGesti.png)
