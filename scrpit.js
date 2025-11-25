document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const icon = menuToggle.querySelector('i');

    // --- 1. Función de Scroll ---
    window.addEventListener("scroll", function() {
        // Si el menú móvil NO está abierto, aplicamos la lógica normal
        if (!navLinks.classList.contains('active')) {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }
    });

    // --- 2. Lógica del Menú Móvil ---
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Cambiar icono (Hamburguesa <-> X)
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                
                // TRUCO: Al abrir el menú, forzamos el fondo blanco del header
                // para que el logo y la X se vean oscuros y legibles.
                navbar.classList.add("scrolled");
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                
                // Al cerrar, si estamos arriba de la página, volvemos a transparente
                if (window.scrollY <= 50) {
                    navbar.classList.remove("scrolled");
                }
            }
        });
    }

    // --- 3. Cerrar menú al hacer click en un enlace ---
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            
            // Restaurar transparencia si estamos arriba
            if (window.scrollY <= 50) {
                navbar.classList.remove("scrolled");
            }
        });
    // --- 1. Efecto Scroll en Navbar ---
    const navbar = document.getElementById("navbar");
    
    window.addEventListener("scroll", function() {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // --- 2. Menú Hamburguesa (Móvil) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Selección de todos los enlaces para cerrar el menú al hacer clic
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    if (menuToggle && navLinks) {
        // Abrir / Cerrar menú
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Cambiar icono de hamburguesa a 'X' (opcional visual)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                // Si abrimos menú, aseguramos que el navbar tenga fondo blanco
                navbar.classList.add("scrolled");
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                // Si estamos arriba y cerramos, quitamos fondo blanco
                if (window.scrollY <= 50) {
                    navbar.classList.remove("scrolled");
                }
            }
        });

        // Cerrar menú al hacer clic en un enlace
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // --- 3. Galería Slider ---
    const slider = document.getElementById('gallerySlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (slider && prevBtn && nextBtn) {
        const scrollAmount = 320; 

        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }
});