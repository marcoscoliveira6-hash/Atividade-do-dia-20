document.getElementById('thumbnail').addEventListener('click', function() {
    const thumb = this;
    const videoContainer = document.getElementById('videoContainer');
    const videoPlayer = document.getElementById('videoPlayer');
    
    // Usando um vídeo de exemplo do YouTube
    videoPlayer.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
    
    thumb.classList.add('hidden');
    videoContainer.classList.remove('hidden');
});
