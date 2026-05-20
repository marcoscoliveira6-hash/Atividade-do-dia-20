document.getElementById('tempInput').addEventListener('input', function() {
    const temp = parseFloat(this.value);
    const body = document.getElementById('body');
    
    if (isNaN(temp)) {
        body.style.backgroundColor = 'white';
    } else if (temp < 40) {
        body.style.backgroundColor = 'green';
    } else if (temp >= 40 && temp <= 70) {
        body.style.backgroundColor = 'yellow';
    } else {
        body.style.backgroundColor = 'red';
    }
});
