let currentLight = 0;
let interval;

function changeLight() {
    const lights = ['red', 'yellow', 'green'];
    
    // Desativar todas
    lights.forEach(id => document.getElementById(id).classList.remove('active'));
    
    // Ativar a atual
    document.getElementById(lights[currentLight]).classList.add('active');
    
    // Próxima luz
    currentLight = (currentLight + 1) % 3;
}

document.getElementById('startBtn').addEventListener('click', function() {
    if (interval) clearInterval(interval);
    
    currentLight = 0;
    changeLight();
    interval = setInterval(changeLight, 2000);
    
    this.disabled = true;
    this.textContent = "Rodando...";
});
