document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');
    
    if (username === '' || password === '') {
        messageDiv.textContent = 'Por favor, preencha todos os campos.';
        messageDiv.className = 'error';
    } else {
        messageDiv.textContent = 'Login realizado com sucesso!';
        messageDiv.className = 'success';
    }
});
