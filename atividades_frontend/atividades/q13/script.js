function calculateIMC() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const resultDiv = document.getElementById('result');
    
    if (weight > 0 && height > 0) {
        const imc = weight / (height * height);
        let category = '';
        
        if (imc < 18.5) category = 'Abaixo do peso';
        else if (imc < 25) category = 'Peso normal';
        else if (imc < 30) category = 'Sobrepeso';
        else category = 'Obesidade';
        
        resultDiv.textContent = `IMC: ${imc.toFixed(2)} (${category})`;
    } else {
        resultDiv.textContent = 'Preencha peso e altura corretamente.';
    }
}

document.getElementById('weight').addEventListener('input', calculateIMC);
document.getElementById('height').addEventListener('input', calculateIMC);
