---
title: Server TCP – Instalação e Configuração
date: '2019-03-12'
description: Instalação e configuração do Server TCP.
categories:
- Instalação/Configuração
- Totali Checkout
tags:
- Instalação
- ServerTCP
slug: server-tcp-instalacao-e-configuracao
featured_image: ''
---

Instalação e configuração do **Server TCP**.

# **Instalação**

O **Server TCP**– responsável pelo controle de licenças de uso, isto é, o número de acessos simultâneos permitidos do Totali Concentrador –**deve ser instalado no servidor de aplicações**. Para tanto, é necessário dispor do arquivo [ ***liberacao.xml***] e** pendrive,** ambos fornecidos pela Área Comercial da EME4.

O arquivo [***liberacao.xml***] contém os módulos, a quantidade e a validade das licenças e deve ser salvo na mesma pasta do arquivo [***ServerTCP.exe***]. O** pendrive**, por sua vez, possui o número de série necessário à liberação da versão/utilização do sistema.

Para instalação, acessar [Server TCP](http://www.totall.com.br/ftp/ServerTCP/), fazer o download e extrair os arquivos contidos em [ ***…ServerTCP.zip***] para a pasta no servidor [***C:\ServerTCP*** ].

| Em [ ***Index of /ftp/ServerTCP*** ] constam os arquivos compactados (.zip) de diferentes versões do Server TCP. Recomenda-se instalar a versão mais atual.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/download_servertcp-e1552491654555.png)

| **Antes de executar o Server TCP** certifique-se de que o pendrive está plugado no servidor.

Executar o **Server TCP**[***ServerTCP.exe*** ].

# **Configuração**

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/proteq1.png)

**Inicialização do Windows**: com esta opção marcada, o Server TCP será inicializado, de forma automática, juntamente com o Windows;

**Gerar Log de todas conexões:** marque esta opção somente quando solicitado;

**Desconectar:** com esta opção marcada, a estação é desconectada e a licença liberada quando, por exemplo, o usuário sair da empresa e deixar o sistema aberto;

**Minimizar:***o S*erver TCP continuará executando, porém seu ícone ficará minimizado à direita da barra de tarefas;

**Carregar licença:**

- **Arquivo XML**: possibilita localizar e carregar o arquivo de licença [***liberacao.xml*** ] no servidor de aplicações;
- **Download **: após a primeira carga do arquivo de licença [***liberacao.xml*** ] faz o atualização não sendo necessário solicitar licenças atualizadas

**Desligar:** fecha o sistema,** não** sendo mais possível acessar as funções do Totali Concentrador.

**Aba Conexões**

Mostra as conexões ativas, isto é, as máquinas/usuários que estão utilizando o Totali Concentrador.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/proteq2.png)

**Aba Licença**

Mostra os dados de licença de uso do sistema, como módulos, número de conexões em cada módulo, data e versão mínima/máxima.

| A atualização da versão requer a solicitação prévia de novas licenças à Área Comercial da EME4.

| O campo [ ***Nr. Série*** ] refere-se ao número de série do pendrive fornecido pela Área Comercial da EME4.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/proteq3.png)

**Aba XML de Licença**

Mostra os arquivos xmls de licença de uso.

As alterações de licença de uso demandam a gravação do arquivo [ ***liberacao.xml***] na pasta [***proteq*** ]. Desta forma, em uma mudança de servidor, basta copiar esta pasta/arquivo para o novo servidor.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/proteq4.png)

Por último é necessário informar o ip do servidor do Server TCP na base de dados.

Para este procedimento, abra um aplicativo de SQL e execute a query:

update tt_idf set proteq=’IPservidor’;

commit;

Para conferir se a informação foi salva corretamente, execute o comando:

select proteq from tt_idf

| O Server TCP utiliza a **porta 5500** para comunicação.

Para testar a comunicação com o Server TCP, executar o **Prompt de Comando do Windows** como administrador.

Executar o comando ***Telnet 5500***.

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/testeproteq-e1553000203524.png)

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/testeproteq1-e1553000016520.png)

Note que, após executar o comando, o título da tela é alterado para [ ***Telnet*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2019/03/testeproteq2.png)

| Caso o comando **Telnet 5500** não seja executado com sucesso, entre em contato com o Suporte Técnico da sua empresa. O técnico irá verificar a necessidade de ativar o recurso Telnet no seu computador, liberar a porta 5500 no firewall, entre outras ações.
