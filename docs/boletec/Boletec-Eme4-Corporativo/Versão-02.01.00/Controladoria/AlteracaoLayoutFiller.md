# Alteração Layout Filler

![](lib/NewItem2637.png)

## Introdução

Para o layout de importação do Parâmetro Tributação Fornecedor foi implementado o Filler.

Efetuado alteração em Filler 05 Fornecedor para receber o GeoCódigo.

Para inserção ou alteração do Parâmetro Tributação Fornecedor é necessário que a linha anterior ao registro esteja preenchida com informações do fornecedor Filler 05. Ou seja, deve-se conter no arquivo uma linha conforme layout de importação do fornecedor e após está linha um novo registro de linha do Parâmetro tributação fornecedor.

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| Fornecedores |  |  |  |  |  |
| Coluna | Tipo | Tamanho | Início | Fim | Conteúdo |
| Filler | S | 2 | 1 | 2 | 05 |
| Nome Fantasia | A | 40 | 3 | 42 |  |
| Pessoa | A | 1 | 43 | 43 | F=Física; J=Jurídica |
| Razão Social | A | 50 | 44 | 93 |  |
| Endereço | A | 50 | 94 | 143 |  |
| CEP | A | 10 | 144 | 153 |  |
| Cidade | A | 25 | 154 | 178 |  |
| Bairro | A | 20 | 179 | 198 |  |
| Estado | A | 2 | 199 | 200 |  |
| Telefone | A | 15 | 201 | 215 |  |
| Fax | A | 15 | 216 | 230 |  |
| E-mail | A | 30 | 231 | 260 |  |
| WWW | A | 30 | 261 | 290 |  |
| Contato | A | 25 | 291 | 315 |  |
| CNPJ | A | 18 | 316 | 333 |  |
| Inscrição Estadual | A | 20 | 334 | 353 |  |
| Categoria | A | 20 | 354 | 373 |  |
| Número Endereço | N | 10 | 374 | 383 |  |
| Caixa Postal | A | 20 | 384 | 403 |  |
| Apuração Fiscal | A | 1 | 404 | 404 | 1=Simples Nacional; 2=Lucro Presumido; 3=Lucro Real; |
| Código Município IBGE | N | 10 | 405 | 414 | GeoCodigo do M3 - caso esteja informado deverá importar o vínculo do município por este código |

Tela Tabela Fornecedores.
