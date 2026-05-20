const status = document.getElementById('status');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const volume = document.getElementById('volume');
const volValue = document.getElementById('volValue');

playBtn.addEventListener('click', function() {
    status.textContent = 'Reproduzindo...';
});

pauseBtn.addEventListener('click', function() {
    status.textContent = 'Pausado';
});

volume.addEventListener('input', function() {
    volValue.textContent = `${this.value}%`;
});
