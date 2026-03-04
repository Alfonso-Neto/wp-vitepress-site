# Envio de E-mail de Pagamentos e Estorno Pagamentos

![](lib/NewItem2637.png)

Envio de E-mail de Pagamentos e Estorno Pagamentos

Implementado a função de envio de e-mail após registro de um pagamento ou estorno de pagamento. Este envio pode ocorrer de duas forma, manual e automático.

Configurações

Caminho da Tela: Elementos Fundamentais > Configurações Gerais > Parâmetros Empresa

![](images/ParametroEmpresaFinanceiro.png)

|  |  |
| --- | --- |
| E-mail Fornecedor | Marcado essa opção será enviado e-mail ao Fornecedor informando o pagamento |
| E-mail Usuário Digitação AP | Marcado essa opção será enviado e-mail ao usuário que incluiu a duplicata no sistema informando o pagamento da mesma |
| Modelo E-mail Pagamentos | modelo para o corpo do e-mail que será enviado. Modelo deverá ser cadastrado em Elementos Fundamentais >> Configurações Gerais >> Modelos de E-mail, com o papel “Pagamentos / Estornos” |
| Diretório Criação Anexos | local em que será salvo o anexo gerado do pagamento/estorno. |
| Formato Fornecedor | Formato do e-mail cadastrado em Central de Informações >> Configuração de Formatos >> Administração, da família Documento Tesouraria |
| Formato Usuário AP | Formato do e-mail cadastrado em Central de Informações >> Configuração de Formatos >> Administração, da família Documento Tesouraria |

![](images/ParEmpresaEnvioEmailPagto.png)

Configurações Tipo de Documento

Caminho da Tela: Elementos Fundamentais > Tipos de Documento > Operações Tesouraria

                  Registrar Pagamentos

                  Estorno Pagamentos

![](images/TipoDoctoPagtoImpressao.png)

Utilização

Caminho da Tela: Financeiro > Tesouraria > Registrar Pagamentos

Após envio automático ou manual é gerado uma ocorrência no documento

![](images/RegPagtoOcorrencia.png)

Caminho da Tela: Financeiro > Tesouraria > Estornar Pagamentos

Após envio automático ou manual é gerado uma ocorrência no documento

![](images/NewItem2599.png)

Envio Manual de E-mail

Caminho da Tela: Financeiro > Tesouraria > Enviar Pagamentos / Estornos via E-mail

Por está tela é possível fazer o envio manual ou até mesmo consultar as ocorrências e Documentos que não foi feito o e-mail automático

![](images/EnvioEmailPagto.png)
