# Migração de Dados Filler

![](lib/NewItem2637.png)

## Introdução

Implementado Fillers para importação de dados da Transportadora / Telefones Adicionais Transportadoras / Informações Auxiliares Transportadoras / Endereços virtuais Transportadoras / Contatos Identificação.

Implementado Filler 34 para importação da Transportadora.

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| Transportadoras |  |  |  |  |  |
| Coluna | Tipo | Tamanho | Início | Fim | Conteúdo |
| Filler | S | 2 | 1 | 2 | 34 |
| Codigo | N | 10 | 3 | 12 |  |
| Nome Fantasia | A | 40 | 13 | 52 |  |
| Pessoa | A | 1 | 53 | 53 | F=Física; J=Jurídica |
| Razão Social | A | 50 | 54 | 103 |  |
| Endereço | A | 50 | 104 | 153 |  |
| CEP | A | 10 | 154 | 163 |  |
| Cidade | A | 25 | 164 | 188 |  |
| Bairro | A | 20 | 189 | 208 |  |
| Estado | A | 2 | 209 | 210 |  |
| Telefone | A | 15 | 211 | 225 |  |
| Fax | A | 15 | 226 | 240 |  |
| E-mail | A | 30 | 241 | 270 |  |
| WWW | A | 30 | 271 | 300 |  |
| Contato | A | 25 | 301 | 325 |  |
| CNPJ | A | 18 | 326 | 343 |  |
| Inscrição Estadual | A | 20 | 344 | 363 |  |
| Categoria | A | 20 | 364 | 383 |  |
| Número Endereço | N | 10 | 384 | 393 |  |
| Caixa Postal | A | 20 | 394 | 413 |  |
| Realiza Conferência | A | 1 | 414 | 414 | "S" ou "N" |
| Código Munícipio IBGE | N | 10 | 415 | 424 | GeoCodigo do M3 - caso esteja informado deverá importar o vínculo do município por este código |

Tela Tabela Transportadoras.

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| Telefones Adicionais Transportadoras | |  |  |  |  |
| Coluna | Tipo | Tamanho | Início | Fim | Conteúdo |
| Filler | S | 2 | 1 | 2 | 08 ou 09 |
| Tipo de Telefone | N | 7 | 3 | 9 | 0=Comercial;1=Residencial;2=Fax;3=Celular;4=Pager;5=Cobrança;6=Vendas Interno;7=Nextel |
| Telefone | A | 15 | 10 | 24 |  |
| Tela Tabela Telefones Adicionais Transportadoras. |  |  |  |  |  |
| Informações Auxiliares Transportadoras | |  |  |  |  |
| Coluna | Tipo | Tamanho | Início | Fim | Conteúdo |
| Filler | S | 2 | 1 | 2 | 13 ou 14 |
| Tipo de Informação | N | 1 | 3 | 3 | 0=Comercial;1=Bancaria;2=Outros;3=Informações Auxiliares;4=Referências;5=Restrições;6=Cobrança; |
| Descrição | A | 250 | 4 | 253 |  |
| Tela Informações Auxiliares Transportadoras. |  |  |  |  |  |
| Endereços Virtuais Transportadoras | |  |  |  |  |
| Coluna | Tipo | Tamanho | Início | Fim | Conteúdo |
| Filler | S | 2 | 1 | 2 | 22 |
| Tipo de Endereço Virtual | N | 1 | 3 | 3 | 0=Email;1=Site;2=Email NFe;3=Email DANFe;4=Rede Social |
| Endereço | A | 120 | 4 | 123 |  |
| Tela Endereços Virtuais Transportadoras. |  |  |  |  |  |
| Contatos Identificação |  |  |  |  |  |
| Coluna | Tipo | Tamanho | Início | Fim | Conteúdo |
| Filler | S | 2 | 1 | 2 | 18 |
| Contato | A | 50 | 3 | 52 |  |
| Tipo de Telefone | A | 1 | 53 | 53 | 0=Comercial;1=Residencial;2=Fax;3=Celular;4=Pager;5=Cobrança;6=Vendas Interno;7=Nextel |
| Telefone | A | 15 | 54 | 68 |  |
| Email | A | 30 | 69 | 98 |  |
| CPF/CNPJ | A | 18 | 99 | 116 | \* Só insere os campos seguintes se tiver CPF/CNPJ |
| Classificação | A | 20 | 117 | 136 | \* |
| Endereço | A | 50 | 137 | 186 | \* |
| CEP | A | 10 | 187 | 196 | \* |
| Cidade | A | 25 | 197 | 221 | \* |
| Bairro | A | 20 | 222 | 241 | \* |
| Estado | A | 2 | 242 | 243 | \* |

Tela Contatos Identificação.
