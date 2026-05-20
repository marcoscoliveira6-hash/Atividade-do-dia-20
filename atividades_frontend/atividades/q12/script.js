const stars = document.querySelectorAll('.star');
const ratingMsg = document.getElementById('ratingMsg');

stars.forEach(star => {
    star.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        
        stars.forEach(s => {
            if (s.getAttribute('data-value') <= value) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
        
        ratingMsg.textContent = `Você deu nota ${value}!`;
    });
});
