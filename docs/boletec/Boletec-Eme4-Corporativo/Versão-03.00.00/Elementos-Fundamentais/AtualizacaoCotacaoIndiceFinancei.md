# Atualização Cotação Indice Financeiro Automático

![](lib/NewItem2637.png)

Atualização Cotação Indice Financeiro Automático

Objetivo

Alimenta as cotações dos índeces Financeiros de forma automática, buscando a informação do site do Bacen.

A consulta é feita a partir do link abaixo:

<https://ptax.bcb.gov.br/ptax_internet/consultaBoletim.do?method=consultarBoletim>

Criação da Tarefa Agendada

Atualização é feita através de Tarefa Agendada, a mesma deve ser configurada para fazer atualização uma vez por dia.

![](images/11nota.jpg) Sistema busca sempre a cotação que fechou do dia anterior, aconselha-se que tarefa seja rodada as 08:00 da manhã, pois houve situação em testes que a mesmo após as 08:00 da manhã a cotação não estáva atualizada.

No momento apenas a Moeda [ Dolar ] foi implementada para atualização.

Caminho da Tela: Central de Informações > Agendador de Tarefa

![](images/TarefaAgedandaAtualizacaoIndiceFinanceiro.png)

![](images/TarefaAgendadaAtualizacaoMoedaParametros.png)
