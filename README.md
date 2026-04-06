# Sistema de Login Dinâmico com Node.js, Express e SQL Server

Este projeto implementa um sistema de login que permite ao usuário se conectar a um banco de dados SQL Server de forma dinâmica, fornecendo as credenciais (usuário, senha, servidor e banco de dados) através de uma interface web. O backend, desenvolvido em Node.js com Express, valida essas credenciais e tenta estabelecer uma conexão com o SQL Server usando a biblioteca `mssql`.

## Funcionalidades

*   **Frontend (HTML, CSS, JavaScript)**: Interface de login moderna e responsiva.
*   **Backend (Node.js, Express)**: Rota `/login` para processar as credenciais.
*   **Conexão Dinâmica ao SQL Server**: A API tenta conectar ao banco de dados usando as informações fornecidas pelo usuário, sem a necessidade de reiniciar o servidor.
*   **Tratamento de Servidor e Porta**: Suporte para o formato `servidor,porta` (ex: `localhost,19509`).
*   **Validação de Campos**: Verificação de campos obrigatórios no frontend e backend.
*   **Feedback Visual**: Mensagens de sucesso/erro e indicador de carregamento (spinner) no frontend.
*   **Segurança Básica**: Uso de `cors` para controle de acesso e tratamento de erros de conexão.

## Pré-requisitos

Certifique-se de ter os seguintes softwares instalados em sua máquina:

*   **Node.js** (versão 14 ou superior)
*   **pnpm** (gerenciador de pacotes, ou `npm`)
*   **SQL Server** (com um usuário e banco de dados para teste)
*   **Navegador Web** (para acessar o frontend)
*   **Postman** (para testar o endpoint da API diretamente)

## Estrutura do Projeto

```
sql-login-system/
├── public/
│   ├── index.html      # Interface do usuário (frontend)
│   ├── styles.css      # Estilos CSS para o frontend
│   └── script.js       # Lógica JavaScript do frontend
├── server.js           # Backend da aplicação (Node.js/Express)
├── package.json        # Dependências e scripts do projeto
├── pnpm-lock.yaml      # Lockfile do pnpm
└── README.md           # Este arquivo de documentação
```

## Instalação e Execução

Siga os passos abaixo para configurar e rodar o projeto:

1.  **Clone o repositório** (ou crie os arquivos manualmente conforme a estrutura acima):

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd sql-login-system
    ```

2.  **Instale as dependências** do backend:

    ```bash
    pnpm install
    # ou npm install
    ```

3.  **Inicie o servidor** Node.js:

    ```bash
    node server.js
    ```

    Você deverá ver a mensagem no console:
    `Servidor de login rodando em http://localhost:3000`

4.  **Acesse o Frontend**: Abra seu navegador e navegue para `http://localhost:3000`.

    Você verá a tela de login onde poderá inserir as credenciais do SQL Server.

## Como Testar

### Testando pelo Frontend (Navegador)

1.  Abra `http://localhost:3000` no seu navegador.
2.  Preencha os campos:
    *   **Usuário**: O nome de usuário do seu SQL Server (ex: `sa`).
    *   **Senha**: A senha correspondente ao usuário.
    *   **Servidor**: O endereço do seu servidor SQL Server. Pode incluir a porta, como `localhost,1433` ou `seu_servidor.database.windows.net,19509`.
    *   **Base de Dados**: O nome da base de dados à qual você deseja se conectar (ex: `AGUS_PROD` ou `AGUS_TESTE`).
3.  Clique no botão "Entrar".
4.  Observe a mensagem de sucesso ou erro abaixo do formulário.

### Testando pelo Postman (Endpoint `/login`)

Você pode testar o endpoint do backend diretamente usando o Postman. Uma collection será fornecida para facilitar.

1.  **Importe a Collection do Postman**: Importe o arquivo `Postman_Login_Collection.json` que será fornecido.
2.  **Configure a Requisição POST**: No Postman, selecione a requisição `POST /login`.
3.  **Corpo da Requisição (Body)**: Utilize o formato `raw` com `JSON` e preencha com os dados de login. Exemplo:

    ```json
    {
        "usuario": "seu_usuario",
        "senha": "sua_senha",
        "servidor": "localhost,1433",
        "base": "master"
    }
    ```

4.  **Envie a Requisição**: Clique em "Send".
5.  **Verifique a Resposta**: A API retornará um JSON com `success: true` ou `success: false` e uma mensagem correspondente, incluindo dados do usuário em caso de sucesso.

## Boas Práticas e Segurança

*   **HTTPS**: Em um ambiente de produção, **sempre** utilize HTTPS para criptografar a comunicação entre o frontend e o backend.
*   **Variáveis de Ambiente**: Para credenciais fixas (se houver), utilize variáveis de ambiente (ex: `.env` com `dotenv`) e **nunca** as exponha no código-fonte ou no frontend.
*   **Validação de Entrada**: O backend já realiza validação básica, mas em sistemas mais complexos, considere validações mais robustas para prevenir injeção de SQL e outros ataques.
*   **Controle de Acesso**: Este sistema apenas testa a conexão. Para um sistema de login completo com autenticação e autorização, você precisaria implementar JWT (JSON Web Tokens) ou sessões para gerenciar o estado do usuário após o login.
*   **Firewall**: Certifique-se de que o firewall do seu SQL Server permite conexões da máquina onde a API está rodando, especialmente se estiver usando portas não padrão (como `19509`).
*   **Timeout de Conexão**: O `connectTimeout` de 15 segundos foi adicionado para evitar que a API fique travada em tentativas de conexão falhas.

## Licença

Este projeto está licenciado sob a licença ISC.
