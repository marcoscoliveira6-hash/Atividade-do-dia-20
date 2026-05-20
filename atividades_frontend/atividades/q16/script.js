const icon = document.getElementById('msgIcon');
const box = document.getElementById('notificationBox');

icon.addEventListener('mouseenter', function() {
    box.classList.remove('hidden');
});

icon.addEventListener('mouseleave', function() {
    box.classList.add('hidden');
});
