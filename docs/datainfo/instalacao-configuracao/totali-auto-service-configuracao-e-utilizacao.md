---
title: Totali Auto Service – Configuração e Utilização
date: '2021-10-28'
description: Totali Commerce – Versão 6.1 | Totali PoS – Versão 15.1B
  | Configuração e utilização
categories:
- Instalação/Configuração
- Totali Auto Service
tags:
- Instalação
slug: totali-auto-service-configuracao-e-utilizacao
featured_image: ''
---

**Totali Commerce – Versão 6.1**|**Totali PoS – Versão 15.1B** | Configuração e utilização

| Totali Commerce – Versão 6.1 (ou superior).

| Totali PoS – Versão 15.1B (ou superior).

# **Configuração**

## **Totali Backoffice**

### **Planos de Pagamento**

Principal > Tabelas > Planos de Pagamento

Necessário configurar um plano de pagamento exclusivo para uso no Totali Auto Service.

Para que esse plano de pagamento seja disponibilizado são necessários os seguintes parâmetros:

Campo [ ***Aplicabilidade***] = [***Auto Service*** ];

Campo [ ***Tipo de Cobrança***] = [***Recebe no Caixa***];

Campo [ ***1o Recebimento (%)*** ***– Mínimo, Máximo e Ideal*** ] = [ ***100%*** ].

Além disso, o plano deve ser exclusivo para o meio de pagamento cartão TEF e estar dentro do vencimento.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/04/4.jpg)    ![](http://docs.eme4.inf.br/wp-content/uploads/2020/04/5.jpg)

### **Usuários**

Principal > Usuários > Cadastro

| Necessário que o usuário ou supervisor tenha a **permissão 0450** habilitada para autorizar eventual diferença de peso na balança.

![](/images/2021/10/Autorizacao_0450-1.png)

## **Totali Commerce Web**

### **Parâmetros Gerais**

Configurações > Parâmetros Gerais

Pesquisar e inserir o parâmetro de tolerância de peso.

![](/images/2021/10/Permitir-diferenca-de-peso-01.png)

Informar valores em gramas que será tolerado pela balança.

![](/images/2021/10/Informar-Tolerancia.png)

##

## **TotallWSLocal.ini**

Na instalação do Totali Auto Service, o arquivo “TotallWSLocal.ini” inicia com o padrão abaixo com relação aos parâmetros de uso da balança.

![](/images/2021/10/totallwslocal.png)

Essa configuração poderá ser alterada caso haja necessidade. Para alterar, localize o arquivo “TotallWSLocal.ini” em C:\TotallPOS\Middleware\ e edite o mesmo para adicionar os novos valores. 

Contexto dos valores aplicados:

[FaixaVariacaoPeso] A balança poderá variar de uma leitura para outra em até 0.009 gramas

[NumeroLeituraEstabilidadePeso] Número de vezes que a balança deverá retornar o mesmo peso para considerar a mesma estabilizada. Após essa quantidade de leituras, o sistema usará o peso (Controle de estabilidade).

[TimeOutLeitura] Tempo em segundos que o sistema tentará comunicação com a balança e se não tiver retorno, exibirá o erro de leitura.

## **Totali Auto Service**

### **Inicialização**

Durante a instalação, na tela [ ***Selecionar Componentes*** ] marcar “Totali Auto Service” para criar ícone de atalho na área de trabalho do windows.

![](/images/2021/10/selecionar-atalho.png)

Abrir o **Totali Auto Service** através do atalho criado e inserir os seguintes parâmetros:

**CNPJ**: Somente números do cnpj da filial;

**Servidor**: IP ou nome da máquina do Middleware da Filial;

**Porta**: Número da Porta do Middleware da Filial;

**TimeOut de carga**: 300;

**Timeout de consultas**: 30;

**Regime Fiscal**: Eletrônico NFE-e e SAT;

**Impressora**: Selecionar o modelo em uso;

**Gaveta**: Nenhuma.

![](/images/2021/10/Dados-da-Filial.png)

Após confirmar os dados, **Totali Auto Service** fará a carga inicial de dados.

![](/images/2021/10/Carga-Inicial-de-Dados.png)

Na tela de Login, inserir dados do usuário para acessar tela de abertura do **Totali Auto Service**.

Acesse o menu [ ***F5 Supervisor***] e [***891 Configurações de ambiente*** ]

![](/images/2021/10/Configuracao-de-Ambiente.png)

Na tela [ ***Configurações de ambiente***]. avance para a próxima página e marque a opção “Auto Atendimento”.

![](/images/2021/10/Configuracao-de-Ambiente-2.png)

Na tela [ ***Configurações de ambiente***]. avance para a próxima página e selecione o modelo de [***Balança de Sacola*** ].

![](/images/2021/10/Configuracao-de-Ambiente-3.png)

**|**É necessário verificar no manual do fabricante da balança como habilitar o parâmetro [***Transmissão contínua de dados habilitada*** ].

Na tela [ ***Configurações de ambiente***]. avance para a próxima página, marque [***Utiliza Sinaleira***] (se adquirido) e [***Utiliza Leitor Serial*** ] (obrigatório) e insira as configurações conforme manual do fabricante.

![](/images/2021/10/Configuracao-de-Ambiente-4.png)

Avance duas páginas e informe a porta de comunicação do PinPad.

Os demais parâmetros são padrões e casos específicos (se ocorrerem) precisam ser avaliados.

![](/images/2021/10/Configuracao-de-Ambiente-5.png)

# **Utilização**

Para iniciar a operação, cliente deve optar se quer ou não informar o seu CPF.

![](/images/2021/10/Informar_CPF.png)

Cliente é orientado a passar o produto ou digitar o código de barras.

![](/images/2021/10/Passe_Produto_no_Leitor-2-1024x538.png)

No caso de ser necessário digitar o código de barras, será apresentada a tela abaixo. Após informar o código, clicar em [***Confirma Digitação***]

![](/images/2021/10/Digitar-Codigo-de-Barras.png)

Cliente será orientado a colocar o item na sacola para poder prosseguir.

![](/images/2021/10/Coloque-na-Sacola.png)

Poderá ocorrer diferença entre o peso informado no cadastro do produto e o peso registrado pela balança no momento da operação. Usuário ou supervisor deverá autorizar a operação.

![](/images/2021/10/autoriza01.png)

![](/images/2021/10/autoriza02.png)

![](/images/2021/10/autoriza03.png)

Ao ser acessada a função [***Supervisor***] será possível ignorar o peso e seguir a operação.

![](/images/2021/10/Ignorar-Peso.png)

Após a inserção do produto, se o cliente precisar de alguma ajuda, pode clicar em [***Preciso de Ajuda***] no canto superior direito da tela. Acenderá a luz indicativa na sinaleira (equipamento opcional).

![](/images/2021/10/Preciso-de-ajuda.png)

Cliente é informado que a ajuda foi solicitada.

![](/images/2021/10/Ajuda-solicitada.png)

Botão [ ***Supervisor*** ] disponibiliza acesso a várias funcionalidades como cancelamento de item, cancelamento da venda,  aplicação de desconto, entre outras.

![](/images/2021/10/Chama-Supervisor.png)

 Será apresentada a tela de acesso do supervisor, a qual vai requerer as credenciais de acesso.

![](/images/2021/10/Tela-Supervisor.png)

Supervisor informa as credencias para acesso às funcionalidades.

![](/images/2021/10/Senha-Supervisor-1024x532.png)

Supervisor pode fazer cancelamento de item ou de venda.

![](/images/2021/10/Cancelamento-de-venda-ou-item.png)

Clicando sobre qualquer item, supervisor pode aplicar desconto. Após a finalização de qualquer ação por parte do supervisor, Totali Auto Service retorna para tela de venda.

![](/images/2021/10/Aplica-Desconto.png)

Finalizada a etapa de leitura dos itens, cliente clica em [***Finalizar Compra***] para ir para tela de meio de pagamento.

![](/images/2021/10/Finalizar-compra.png)

Cliente escolhe o meio de pagamento e segue instruções para inserir ou aproximar cartão e digital a senha, quando requerida.

![](/images/2021/10/Escolhe_Meio_de_Pagamento.png)

![](/images/2021/10/Registrando_Doc_Fiscal.png)

![](/images/2021/10/Compra_Finalizada.png)

![](/images/2021/09/LogoGesti.png) [2021077325](https://gesti.datainfo.inf.br/gesti/usuario/chamado_detalhes.php?COD_CHAMADO=2021077325)
