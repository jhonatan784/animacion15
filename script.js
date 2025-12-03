// Seleccionamos todos los elementos que deben animarse al hacer scroll
const animElements = document.querySelectorAll('.anim-scroll');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, {
    threshold: 0.1 // se activa cuando al menos 10% del elemento está visible
});

// Observamos cada elemento animado
animElements.forEach(el => observer.observe(el));
