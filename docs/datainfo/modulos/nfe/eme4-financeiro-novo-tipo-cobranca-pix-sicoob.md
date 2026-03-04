---
title: 'EME4 – Financeiro: Novo Tipo Cobrança Pix Sicoob'
date: '2023-06-12'
description: EME4 5.16.00– Novo tipo de cobrança via Pix para instituição Sicoob
  disponível
categories:
- EME4
- EME4 Financeiro
- EME4 Vendas
- Fio e Ferro
- NFe
tags:
- bloquetos
- copia e cola
- NotasFiscaisVendas
- Pix
slug: eme4-financeiro-novo-tipo-cobranca-pix-sicoob
featured_image: ''
---

**EME4 5.16.00**– Novo tipo de cobrança via Pix para instituição Sicoob disponível

**Módulos: M3ComunicacaoPIX, M3ContasRec, M3ConfiguracoesGenerico, M3Documentos e M3EstruturaInterna**

Nas configurações de Parâmetros Empresa, é preenchida a aba Certificado Digital utilizando os arquivos disponibilizados pelo Sicoob

* Esses arquivos permitirão que sejam gerados QR Code e código Copia e Cola válidos para a parcela CRE;

![](https://gesti.datainfo.inf.br/gesti/anexos/apontamento/2022099169_16861673076480df0b58769.png)

Necessário cadastrar Tipo de Cobrança com a nova consistência banco “Imprime PIX”

* ESSE MÉTODO SÓ FUNCIONA COM O BANCO SICOOB;

![](https://gesti.datainfo.inf.br/gesti/anexos/apontamento/2022099169_16861673076480df0b58b38.png)

Ao registrar uma nota fiscal no sistema, informar na aba parcelamento o tipo de cobrança cadastrado anteriormente;

* A GERAÇÃO DO CÓDIGO PIX APENAS OCORRE NA 1ª PARCELA (Valendo para parcelamento à vista ou somente a primeira parcela caso haja mais de uma. No exemplo abaixo foi feito parcelamento em 4x, note que o valor gerado posteriormente no pix equivale a somente 1 parcela);

![](https://gesti.datainfo.inf.br/gesti/anexos/apontamento/2022099169_16861673076480df0b59016.png)

Após confirmação da nota e gerada a parcela CRE, o código copia e cola e o QR Code são disponibilizados via ações > Exibir informações Pix;

![](https://gesti.datainfo.inf.br/gesti/anexos/apontamento/2022099169_16861673076480df0b597d6.png)

O código copia e cola ainda poderá ser visualizado futuramente no documento da parcela CRE em Financeiro > Receitas > Consultar Títulos;

![](https://gesti.datainfo.inf.br/gesti/anexos/apontamento/2022099169_16861673076480df0b59eb9.png)

Foi criado um formato de relatório para impressão e envio de e-mail do código para pagamento da parcela CRE em Pix;

* O formato só fica disponível caso seja selecionada conta bancária da Sicoob cadastrada;

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/06/2023-06-12_13h33_46.png)

![](https://docs.datainfo.inf.br/wp-content/uploads/2023/06/relatorio-pix.png)
