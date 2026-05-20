document.getElementById('transferBtn').addEventListener('click', function() {
    const amount = parseFloat(document.getElementById('amount').value);
    const balanceSpan = document.getElementById('balance');
    let balance = parseFloat(balanceSpan.textContent);
    const status = document.getElementById('status');
    
    if (isNaN(amount) || amount <= 0) {
        status.textContent = 'Digite um valor válido.';
        status.className = 'error';
    } else if (amount > balance) {
        status.textContent = 'Saldo insuficiente.';
        status.className = 'error';
    } else {
        if (confirm(`Confirmar transferência de R$ ${amount.toFixed(2)}?`)) {
            balance -= amount;
            balanceSpan.textContent = balance.toFixed(2);
            status.textContent = 'Transferência realizada com sucesso!';
            status.className = 'success';
        } else {
            status.textContent = 'Operação cancelada.';
            status.className = '';
        }
    }
});
