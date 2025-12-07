// Configuração da API
const API_URL = 'http://localhost:3000/api';

// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', function () {
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
});

// Função de login
async function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('senha').value;
  const submitButton = event.target.querySelector('.btn-login');

  // Validação básica
  if (!email || !password) {
    showError('Por favor, preencha todos os campos');
    return;
  }

  // Desabilita o botão durante o request
  submitButton.disabled = true;
  submitButton.textContent = 'Entrando...';

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      // Login bem-sucedido
      showSuccess('Login realizado com sucesso!');

      // Salva informações do usuário (opcional)
      localStorage.setItem('userEmail', data.email);

      // Redireciona para a página de sucesso após 1 segundo
      setTimeout(() => {
        window.location.href = '/assets/page.html';
      }, 1000);

    } else {
      // Erro no login
      showError(data.error || 'Erro ao fazer login');
      submitButton.disabled = false;
      submitButton.textContent = 'Entrar';
    }

  } catch (error) {
    console.error('Erro:', error);
    showError('Erro ao conectar com o servidor. Verifique se o backend está rodando.');
    submitButton.disabled = false;
    submitButton.textContent = 'Entrar';
  }
}

// Função para mostrar mensagem de erro
function showError(message) {
  // Remove mensagens anteriores
  removeMessages();

  const errorDiv = document.createElement('div');
  errorDiv.className = 'message-box error-message';
  errorDiv.innerHTML = `
    <i class="bi bi-exclamation-circle"></i>
    <span>${message}</span>
  `;

  const form = document.getElementById('loginForm');
  form.insertBefore(errorDiv, form.firstChild);

  // Remove a mensagem após 5 segundos
  setTimeout(() => errorDiv.remove(), 5000);
}

// Função para mostrar mensagem de sucesso
function showSuccess(message) {
  // Remove mensagens anteriores
  removeMessages();

  const successDiv = document.createElement('div');
  successDiv.className = 'message-box success-message';
  successDiv.innerHTML = `
    <i class="bi bi-check-circle"></i>
    <span>${message}</span>
  `;

  const form = document.getElementById('loginForm');
  form.insertBefore(successDiv, form.firstChild);
}

// Remove mensagens anteriores
function removeMessages() {
  const messages = document.querySelectorAll('.message-box');
  messages.forEach(msg => msg.remove());
}

// Função de registro (para futura implementação)
async function handleRegister(email, password) {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      showSuccess('Usuário registrado com sucesso! Faça login.');
      return true;
    } else {
      showError(data.error || 'Erro ao registrar usuário');
      return false;
    }

  } catch (error) {
    console.error('Erro:', error);
    showError('Erro ao conectar com o servidor');
    return false;
  }
}
