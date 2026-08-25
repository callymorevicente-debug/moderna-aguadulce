// Manejo del formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const telefono = this.querySelector('input[type="tel"]').value;
    const mensaje = this.querySelector('textarea').value;
    
    // Validación básica
    if (!nombre || !email || !mensaje) {
        alert('Por favor completa todos los campos requeridos.');
        return;
    }
    
    // Enviar por WhatsApp
    const textoMensaje = `Hola, soy ${nombre}.%0A%0ANombre: ${nombre}%0AEmail: ${email}%0ATelefono: ${telefono}%0A%0AMensaje: ${mensaje}`;
    const numeroWhatsApp = '5076675916'; // Número de Moderna Comercial
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoMensaje}`;
    
    window.open(urlWhatsApp, '_blank');
    
    // Limpiar formulario
    this.reset();
    alert('¡Mensaje enviado! Serás redirigido a WhatsApp.');
});

// Animación de scroll suave (ya está en HTML con scrollIntoView)
// Esta función agrega efecto de aparición cuando se hace scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos
document.querySelectorAll('.sucursal-card, .producto-card, .contact-method').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Agregar animación CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Actualizar año en footer
const year = new Date().getFullYear();
const footerYear = document.querySelector('.footer p');
if (footerYear) {
    footerYear.textContent = `© ${year} Distribuidora Moderna de Aguadulce. Todos los derechos reservados.`;
}