document.addEventListener('DOMContentLoaded', () => {
    const contactoForm = document.querySelector('form');
    
    if (contactoForm) {
        contactoForm.addEventListener('submit', (e) => {
            // No cancelamos el envío, pero podemos añadir un efecto visual
            const btn = contactoForm.querySelector('button');
            btn.innerHTML = "Enviando...";
            btn.style.background = "#22c55e"; // Cambia a verde al hacer clic
        });
    }

    // Efecto de revelado para las tarjetas al hacer scroll
    const cards = document.querySelectorAll('.job, .project');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });
});