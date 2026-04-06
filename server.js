const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sql = require('mssql');
const path = require('path');

const app = express();
const port = 3001;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Servir arquivos estáticos do frontend

/**
 * Rota de Login Adaptada
 * Recebe: usuario, senha, servidor, base
 * Valida conexão e depois consulta a tabela AGUSUAR
 */
app.post('/login', async (req, res) => {
    const { usuario, senha, servidor, base } = req.body;

    // Validação básica de campos obrigatórios
    if (!usuario || !senha || !servidor || !base) {
        return res.status(400).json({
            success: false,
            message: 'Preencha todos os campos'
        });
    }

    // 🔹 trata servidor e porta
    let server = servidor;
    let port = 1433;

    if (servidor.includes(',')) {
        const partes = servidor.split(',');
        server = partes[0].trim();
        port = parseInt(partes[1].trim());
    }

    // Configuração dinâmica do mssql
    const config = {
        user: usuario,      // login SQL
        password: senha,
        server: server,
        port: port,
        database: base,
        options: {
            encrypt: false, // Conforme solicitado (encrypt: false)
            trustServerCertificate: true // Útil para ambientes locais/desenvolvimento
        }
    };

    try {
        // 🔌 conecta no banco (igual VB faz)
        console.log(`Tentando conectar ao servidor: ${server}:${port} no banco ${base}...`);
        const pool = await sql.connect(config);

        // 🔎 valida usuário na AGUSUAR (igual VB)
        console.log(`Validando usuário ${usuario} na tabela AGUSUAR...`);
        const result = await pool.request()
            .input('usuario', sql.VarChar, usuario)
            .query(`
                SELECT 
                    U1_IDUSUARIO,
                    NOME,
                    NOME_USUARIO,
                    D2_DTVALIDADE,
                    GETDATE() as DATA_ATUAL
                FROM AGUSUAR
                WHERE NOME = @usuario
            `);

        // Se não encontrar o usuário na tabela AGUSUAR
        if (result.recordset.length === 0) {
            await pool.close(); // Fecha a conexão
            return res.status(401).json({
                success: false,
                message: 'Usuário não cadastrado'
            });
        }

        const user = result.recordset[0];

        // 🔒 valida data de validade (igual VB)
        if (user.D2_DTVALIDADE) {
            const validade = new Date(user.D2_DTVALIDADE);
            const hoje = new Date(user.DATA_ATUAL);

            if (validade < hoje) {
                await pool.close(); // Fecha a conexão
                return res.status(403).json({
                    success: false,
                    message: 'Usuário sem permissão (validade expirada)'
                });
            }
        }

        // Fecha a conexão após a validação bem-sucedida (ou mantém aberta se for usar para outras rotas)
        await pool.close();

        // ✅ sucesso
        console.log('Login realizado com sucesso ✅');
        res.json({
            success: true,
            message: 'Login realizado com sucesso ✅',
            user: {
                id: user.U1_IDUSUARIO,
                nome: user.NOME,
                nome_usuario: user.NOME_USUARIO
            }
        });

    } catch (err) {
        console.error('Erro durante o login:', err.message);
        
        // Trata erros de conexão (ex: senha do SQL errada, servidor offline)
        let userFriendlyMessage = err.message;
        if (err.code === 'ELOGIN') {
            userFriendlyMessage = 'Usuário ou senha do SQL Server incorretos.';
        } else if (err.code === 'ETIMEOUT') {
            userFriendlyMessage = 'Tempo de conexão esgotado. Verifique o servidor e a porta.';
        }

        res.status(500).json({
            success: false,
            message: userFriendlyMessage
        });
    }
});

// Iniciar o servidor
app.listen(port, () => {
    console.log(`Servidor de login rodando em http://localhost:${port}`);
});
