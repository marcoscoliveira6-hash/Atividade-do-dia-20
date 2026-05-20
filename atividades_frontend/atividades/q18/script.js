const slots = document.querySelectorAll('.time-slot');
const display = document.getElementById('selectedTime');

slots.forEach(slot => {
    slot.addEventListener('click', function() {
        // Remover seleção anterior
        slots.forEach(s => s.classList.remove('selected'));
        
        // Adicionar nova seleção
        this.classList.add('selected');
        
        const time = this.getAttribute('data-time');
        display.textContent = `Horário selecionado: ${time}`;
    });
});
