# Exercício RI5

Repositório com a resolução do exercício de Técnicas de Programação RI5, utilizando TypeScript e JavaScript.

*P.S.: Em um dos arquivos do RI5 existe um easter egg.*

## 📋 Pré-requisitos

Para rodar o projeto, você precisará do Node.js instalado na sua máquina.

### 1. Instalar o Node.js (Windows)
```bash
winget install OpenJS.NodeJS.LTS
```

### 2. Como inicializar os projetos
Para o projeto TypeScript RI5
Primeiro é necessário compilar o código para JavaScript e depois executá-lo:

```Bash
tsc nomeDoArquivo.ts
node nomeDoArquivo.js
```
(Exemplo: tsc index.ts seguido de node index.js)

### 3. Descrição dos Exercícios
RI5: Código Modular (TypeScript)

Segue a mesma ideia do RI4 e RI3, porém utilizando TypeScript e boas práticas de programação.

O objetivo é evitar bugs e facilitar a manutenção, separando cada classe em um arquivo individual usando export e acessando-as via import no arquivo index.ts.