document.getElementById('brlValue').addEventListener('input', function() {
    const brl = parseFloat(this.value);
    const usdDisplay = document.getElementById('usdResult');
    const rate = 5.00; // Taxa fixa para o exemplo
    
    if (!isNaN(brl)) {
        const usd = brl / rate;
        usdDisplay.textContent = `$ ${usd.toFixed(2)}`;
    } else {
        usdDisplay.textContent = '$ 0.00';
    }
});
