/**
 * Script de Login - Frontend
 * Responsável por validar os campos e enviar os dados para o backend
 */

// Elementos do DOM
const loginForm = document.getElementById('loginForm');
const usuarioInput = document.getElementById('usuario');
const senhaInput = document.getElementById('senha');
const servidorInput = document.getElementById('servidor');
const baseInput = document.getElementById('base');
const submitBtn = document.getElementById('submitBtn');
const spinner = document.getElementById('spinner');
const resultMessage = document.getElementById('resultMessage');

/**
 * Valida um campo individual
 * @param {HTMLElement} input - Elemento input
 * @param {string} errorElementId - ID do elemento de erro
 * @returns {boolean} - true se válido, false caso contrário
 */
function validateField(input, errorElementId) {
    const errorElement = document.getElementById(errorElementId);
    const value = input.value.trim();

    if (!value) {
        errorElement.textContent = 'Este campo é obrigatório.';
        input.style.borderColor = '#e74c3c';
        return false;
    }

    // Validação específica para o campo Servidor
    if (input.id === 'servidor') {
        if (!isValidServerFormat(value)) {
            errorElement.textContent = 'Formato inválido. Use: servidor,porta (ex: localhost,1433)';
            input.style.borderColor = '#e74c3c';
            return false;
        }
    }

    errorElement.textContent = '';
    input.style.borderColor = '#e0e0e0';
    return true;
}

/**
 * Valida o formato do servidor (pode ser "servidor" ou "servidor,porta")
 * @param {string} serverInput - String do servidor
 * @returns {boolean} - true se válido
 */
function isValidServerFormat(serverInput) {
    // Aceita: "localhost", "localhost,1433", "servidor.com,19509", etc.
    const serverRegex = /^[a-zA-Z0-9\.\-_]+(?:,[0-9]{1,5})?$/;
    return serverRegex.test(serverInput);
}

/**
 * Valida todos os campos do formulário
 * @returns {boolean} - true se todos os campos são válidos
 */
function validateForm() {
    const isUsuarioValid = validateField(usuarioInput, 'usuarioError');
    const isSenhaValid = validateField(senhaInput, 'senhaError');
    const isServidorValid = validateField(servidorInput, 'servidorError');
    const isBaseValid = validateField(baseInput, 'baseError');

    return isUsuarioValid && isSenhaValid && isServidorValid && isBaseValid;
}

/**
 * Limpa as mensagens de erro ao digitar
 */
function clearErrorOnInput(input, errorElementId) {
    input.addEventListener('input', () => {
        const errorElement = document.getElementById(errorElementId);
        errorElement.textContent = '';
        input.style.borderColor = '#e0e0e0';
    });
}

/**
 * Exibe uma mensagem de resultado (sucesso ou erro)
 * @param {string} message - Mensagem a exibir
 * @param {string} type - Tipo: 'success' ou 'error'
 */
function showResultMessage(message, type) {
    resultMessage.textContent = message;
    resultMessage.className = `result-message show ${type}`;

    // Auto-hide após 5 segundos
    setTimeout(() => {
        resultMessage.classList.add('hidden');
    }, 5000);
}

/**
 * Envia os dados de login para o backend
 */
async function handleLogin(event) {
    event.preventDefault();

    // Valida o formulário
    if (!validateForm()) {
        showResultMessage('Por favor, preencha todos os campos corretamente.', 'error');
        return;
    }

    // Desabilita o botão e mostra o spinner
    submitBtn.disabled = true;
    spinner.classList.add('show');

    try {
        // Prepara os dados (agora com 'base' em vez de 'banco')
        const loginData = {
            usuario: usuarioInput.value.trim(),
            senha: senhaInput.value.trim(),
            servidor: servidorInput.value.trim(),
            base: baseInput.value.trim()
        };

        // Faz a requisição POST para o backend
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });

        const data = await response.json();

if (data.success) {
    const userInfo = data.user ? 
        `${data.user.nome} (${data.user.nome_usuario})` : 
        'Usuário';

    showResultMessage(`✓ ${data.message} Bem-vindo, ${userInfo}!`, 'success');

    // 🔥 SALVA usuário no navegador
    localStorage.setItem('user', JSON.stringify(data.user));

    // 🔥 REDIRECIONA após 1.5s
    setTimeout(() => {
        window.location.href = 'home.html';
    }, 1500);
} else {
            // Erro: exibe a mensagem do backend
            showResultMessage(`✗ ${data.message}`, 'error');
        }

    } catch (error) {
        console.error('Erro ao fazer login:', error);
        showResultMessage('Erro ao conectar ao servidor. Tente novamente.', 'error');
    } finally {
        // Re-habilita o botão e esconde o spinner
        submitBtn.disabled = false;
        spinner.classList.remove('show');
    }
}

/**
 * Inicializa os event listeners
 */
function initEventListeners() {
    // Limpa erros ao digitar
    clearErrorOnInput(usuarioInput, 'usuarioError');
    clearErrorOnInput(senhaInput, 'senhaError');
    clearErrorOnInput(servidorInput, 'servidorError');
    clearErrorOnInput(baseInput, 'baseError');

    // Submissão do formulário
    loginForm.addEventListener('submit', handleLogin);
}

// Inicializa quando o DOM está pronto
document.addEventListener('DOMContentLoaded', initEventListeners);
