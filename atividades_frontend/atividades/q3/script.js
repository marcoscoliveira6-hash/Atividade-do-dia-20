document.getElementById('comment').addEventListener('input', function() {
    const remaining = 200 - this.value.length;
    document.getElementById('counter').textContent = remaining;
});
