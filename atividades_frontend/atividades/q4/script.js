document.getElementById('quantity').addEventListener('input', function() {
    const quantity = parseInt(this.value) || 0;
    const unitPrice = parseFloat(document.getElementById('unitPrice').textContent);
    const total = quantity * unitPrice;
    document.getElementById('totalPrice').textContent = total.toFixed(2);
});
