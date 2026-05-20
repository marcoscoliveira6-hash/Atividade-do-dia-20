const votes = {
    A: 0,
    B: 0
};

document.querySelectorAll('.vote-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const candidate = this.getAttribute('data-candidate');
        votes[candidate]++;
        document.getElementById(`votes${candidate}`).textContent = votes[candidate];
    });
});
