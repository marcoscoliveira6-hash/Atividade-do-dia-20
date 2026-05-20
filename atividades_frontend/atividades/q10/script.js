document.getElementById('stockQty').addEventListener('input', function() {
    const qty = parseInt(this.value);
    const alertMsg = document.getElementById('alertMsg');
    
    if (!isNaN(qty) && qty < 10) {
        alertMsg.textContent = 'Atenção: Estoque baixo (menos de 10 unidades)!';
        alertMsg.className = 'low-stock';
    } else {
        alertMsg.textContent = '';
        alertMsg.className = '';
    }
});
