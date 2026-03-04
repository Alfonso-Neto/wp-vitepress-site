---
title: Totali Delivery – Distribuição de Carga
date: '2024-06-03'
description: Totali Commerce – Versão 6.7 R0 Nessa versão foi implementada a
  possiblidade de definir um ou mais itens como “Entrega Futura” antes
  de fazer a separação e a quilometragem inicial e final do veículo de entrega. Demais
  funcionalidades funcionam em todas as versões anteriores.
categories:
- Documentação
- Totali
- Totali Delivery
tags: []
slug: totali-delivery-distribuicao-de-carga
featured_image: ''
---

**Totali Commerce – Versão 6.7 R0**

Nessa versão foi implementada a possiblidade de definir um ou mais itens como “Entrega Futura” antes de fazer a separação e a quilometragem inicial e final do veículo de entrega. Demais funcionalidades funcionam em todas as versões anteriores.

# DAV Loja Entrega – Televendas

Principal > Produtos > Distribuição de Carga

Neste modelo de Pré-Venda o processo ocorre inteiramente no Totali Delivery com a criação de uma nova carga, separação e inclusão dos itens na carga e fechamento da carga para emissão da nota fiscal de remessa.

No Totali Order Desktop, faça um DAV e marque a opção [Televendas].

![](/images/2024/06/DAV-Televendas.png)

No  Totali Delivery inicie o processo criando uma nova carga informando a placa do veículo e motorista. Opcionalmente, informe a quilometragem inicial do veículo.

![](/images/2024/06/Delivery-Nova-Carga.png)

Clique em [Selecionar Produtos Sem Carga Definida] e use a opção [Filtros] com diversas opções de localização da Pré-Venda. Neste caso, foi usado o nome do cliente.

![](/images/2024/06/Delivery-Localiza-DAV.png)

Clique em [OK] para filtrar.

![](/images/2024/06/Delivery-Localiza-DAV-02.png)

Faça a separação do itens alterando a [Situação] inicial [Aberto] para uma das opções abaixo. Selecione a [Carga] criada anteriormente. Clique em [OK] para finalizar a separação.

- Em Falta – Em caso de erro de estoque;
- Encomendado – Produto ficará pendente até que seja efetuada a compra;
- Não Separado – Pode ser realizado em um segundo momento antes de fechar a carga;
- Separado – Pronto para emissão do documento fiscal

![](/images/2024/06/Delivery-Localiza-DAV-03.png)

Finalizadas todas as separações (podem ser incluídas notas até atingir a capacidade de peso do veículo), desmarque a opção [Selecionar Produtos Sem Carga Definida] para poder fechar a carga e emitir a nota fiscal. O Campo [KM Final] fica disponível depois do fechamento da carga e pode ser preenchido depois do retorno do veículo.

![](/images/2024/06/Delivery-Fecha-Carga.png)

No Totali Checkout, acesse F5 > Reimpressão F6 > 3 Impr. Grupo > Notas de Romaneio.

![](/images/2024/06/Checkout-Impressao-em-Grupo-01.png)

![](/images/2024/06/Checkout-Impressao-em-Grupo-02.png)

![](/images/2024/06/Checkout-Impressao-em-Grupo-03.png)

![](/images/2024/06/Checkout-Impressao-em-Grupo-04.png)

# DAV Loja Entrega – Fatura e Remessa

No Totali Order Desktop, faça um DAV e marque a opção [Televendas].

![](/images/2024/06/DAV-Loja-Entrega.png)

No processo de venda com opção [Loja Entrega] são emitidas duas notas. A primeira como comprovante de pagamento, denominada de “Simples Faturamento” e a segunda denominada “Simples Remessa” que será usada para realizar a entrega dos produtos.

No Totali Checkout, acesse F11 > F4 e selecione a Pré-Venda para resgate.

![](/images/2024/06/Checkout-Nota-Simples-Fatura-01.png)

Após a emissão da nota de simples remessa, abra o Totali Delivery e faça o processo de separação conforme já demonstrado acima. Nesse tipo de operação foi implementada a possibilidade de definir um ou mais itens como “Entrega Futura” antes de fazer a separação.

Caso deseje usar essa opção, faça como primeiro passo, assim o item definido como “Entrega Futura” desaparecerá da lista de produtos a serem separados e entregues.

![](/images/2024/06/Item-Entrega-Futura.png)

Definindo item como “Entrega Futura”, o mesmo desaparece da lista, ficando os itens restantes para separação.

![](/images/2024/06/Item-Entrega-Futura-02.png)

### Totali Backoffice – Efetivar Entrega Futura

O item definido como “Entrega Futura”, fica disponível para alteração no Totali Backoffice, onde pode ter seu estado redefinido depois de ser adquirido, fazendo com que o mesmo volte a estar disponível para separação no Totali Delivery.

Principal > Vendas\Títulos > Entrega Futura

![](/images/2024/06/Efetiva-Entrega-Futura.png)

Para disponibilizar o item novamente no Totali Delivery para ser separado e enviado ao cliente, altere o [Tipo de Entrega] para [Loja Entrega Novamente].

![](/images/2024/06/Efetiva-Entrega-Futura-02.png)

### Totali Order Desktop – Efetivar Entrega Futura

O mesmo processo acima também pode ser realizado pelo Totali Order Desktop.

Principal > Vendas\Títulos > Entrega Futura

![](/images/2024/06/Order-Evetiva-Entrega-Futura.png)

---

Depois de definidos eventuais itens que serão adquiridos e entregues posteriormente, inicie o processo de separação como já demonstrado acima com a criação de uma nova carga, separação e inserção do itens da carga criada, fechamento da carga e emissão do documento fiscal de transporte.

![](/images/2024/06/Separa-Itens-Restantes.png)

![](/images/2024/06/Fecha-Carga-Itens-Restantes.png)

Finalize o processo fazendo a emissão da nota fiscal. No Totali Checkout acesse: F5 > Reimpressão F6 > 3 Impr. Grupo > Notas de Romaneio.

![](/images/2024/06/Emite-Doc-Fiscal.png)

![](/images/2021/09/LogoGesti.png) [2024034125](https://gesti.datainfo.inf.br/gesti/atendimento/chamado_detalhes.php?COD_CHAMADO=2024034125)
