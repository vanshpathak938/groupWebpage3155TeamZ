function toggleBio(bioId, btn) {
    const bio = document.getElementById(bioId);
    const isOpen = bio.classList.contains('open');

    if (isOpen) {
        bio.classList.remove('open');
        bio.style.display = 'none';
        btn.classList.remove('open');
        btn.querySelector('.toggle-text').textContent = 'Read Bio';
    } else {
        bio.style.display = 'block';
        bio.classList.add('open');
        btn.classList.add('open');
        btn.querySelector('.toggle-text').textContent = 'Hide Bio';
    }
}

function showSection(sectionId, btn) {
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const target = document.getElementById(sectionId);
    target.style.display = 'block';
    setTimeout(() => target.classList.add('active'), 10);

    if (btn) btn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();

    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));

    const ruleItems = document.querySelectorAll('.rule-item');
    const ruleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });

    ruleItems.forEach(item => ruleObserver.observe(item));
});