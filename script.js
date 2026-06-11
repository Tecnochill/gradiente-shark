document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menu Responsivo (Toggle Mobile)
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Altera o ícone visível conforme o estado
            if (navMenu.classList.contains('active')) {
                menuToggle.textContent = '✕';
            } else {
                menuToggle.textContent = '☰';
            }
        });
    }

    // 2. Mudança de Estilo do Header ao Rolar a Página (Scroll)
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Validação e Interceptação de Envio do Formulário de Newsletter
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMessage = document.getElementById('newsletter-message');
    
    if (newsletterForm && newsletterMessage) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email && validateEmail(email)) {
                newsletterMessage.textContent = `Sucesso! O e-mail (${email}) foi cadastrado no radar da SharkZone.`;
                newsletterMessage.classList.add('success');
                newsletterMessage.classList.remove('error');
                newsletterForm.reset();
            } else {
                newsletterMessage.textContent = 'Por favor, insira um e-mail válido.';
                newsletterMessage.classList.add('error');
                newsletterMessage.classList.remove('success');
            }
        });
    }

    // Função auxiliar para validação de e-mail
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});