document.getElementById('password').addEventListener('input', function() {
    const password = this.value;
    const strengthDiv = document.getElementById('strength');
    
    if (password.length === 0) {
        strengthDiv.textContent = 'Força da senha';
        strengthDiv.className = 'strength-meter';
    } else if (password.length < 6) {
        strengthDiv.textContent = 'Senha Fraca';
        strengthDiv.className = 'strength-meter weak';
    } else if (password.length >= 6 && password.length <= 8) {
        strengthDiv.textContent = 'Senha Média';
        strengthDiv.className = 'strength-meter medium';
    } else {
        strengthDiv.textContent = 'Senha Forte';
        strengthDiv.className = 'strength-meter strong';
    }
});
