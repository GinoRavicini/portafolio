// Navegación suave
document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {

    link.addEventListener('click', function (e) {

        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        // Cerrar el menú desplegable en dispositivos móviles
        const navbar = document.querySelector('#nav');

        if (navbar && navbar.classList.contains('show')) {
            const collapse = bootstrap.Collapse.getOrCreateInstance(navbar);
            collapse.hide();
        }

        // Marcar la sección seleccionada
        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });

});