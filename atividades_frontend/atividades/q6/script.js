document.getElementById('brightness').addEventListener('input', function() {
    const value = this.value;
    const lamp = document.getElementById('lamp');
    lamp.style.opacity = value / 100;
    lamp.style.boxShadow = `0 0 ${value/2}px yellow`;
});
