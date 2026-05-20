document.getElementById('fileInput').addEventListener('change', function() {
    const fileNameDiv = document.getElementById('fileName');
    if (this.files && this.files.length > 0) {
        fileNameDiv.textContent = `Arquivo selecionado: ${this.files[0].name}`;
    } else {
        fileNameDiv.textContent = 'Nenhum arquivo selecionado';
    }
});
