---
title: Gesti – Tarefa Agendada para Envio de E-mails/Notificações
date: '2020-03-18'
description: Tarefa agendada para envio de e-mails/notificações referentes a abertura
  de tickets e tramitação de apontamentos.
categories:
- Gesti
tags:
- TarefasAgendadas
slug: gesti-tarefa-agendada-para-envio-de-e-mails-notificacoes
featured_image: ''
---

Tarefa agendada para **envio de e-mails/notificações** referentes a abertura de tickets e tramitação de apontamentos.

# **Configuração**

## **Habilitar Funcionalidades**

Marcar a opção  [ ***Enviar e-mail através do agendamento*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada2.png)

Acessar [ ***Agendador de Tarefas*** ] do Windows.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada3.png)

Clicar em [ ***Criar Tarefa…*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada4.png)

Na aba [ ***Geral***] informar [***Nome***] para a tarefa agendada e marcar a opção [***Executar estando o usuário conectado ou não*** ].

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada5.png)

Na aba [ ***Disparadores***] clicar em  [***Novo…*** ].

Marcar a opção [ ***Repetir a tarefa a cada*** ] e informar o tempo de repetição da tarefa e o período de tempo.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada6.png)

Na aba [ ***Ações***] clicar em [***Novo…*** ].

Em [ ***Programa/script*** ] informar o caminho do executável do php 7 (ex: C:\Gesti\php7\php.exe).

Em [ ***Adicione argumentos (opcional)*** ] informar o caminho do arquivo “cron_email.php” (ex: C:/www/Gesti/branches/IMPL/cron_email.php).

**| php.exe** é o aplicativo php que executa o arquivo cron_email.php.

**cron_mail.php** é o script que dispara o envio de e-mails e, além disso, verifica a caixa de entrada ref. [abertura de tickets e tramitação de apontamentos via e-mail.](http://docs.eme4.inf.br/gesti-abertura-de-tickets-e-tramitacao-de-apontamentos-por-e-mail)

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada7.png)

Depois de criada a tarefa agendada pode-se visualizá-la na lista de tarefas com o status “Pronto”.

![](http://docs.eme4.inf.br/wp-content/uploads/2020/03/Gesti_TarefaAgendada8.png)

| Para **verificar se o e-mail foi enviado **, esperar o tempo definido na tarefa e verificar a caixa de entrada de e-mails. Ou, ainda, verificar no arquivo [** log_envio_email.txt** ] se o e-mail foi enviado com sucesso.

Para que os **e-mails corporativos do Gmail** funcionem como remetente é necessário conectar no servidor e logar pelo browser no e-mail para que, então, o dispositivo seja liberado para envio.
