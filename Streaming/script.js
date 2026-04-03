// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    // Check for saved theme preference or default to dark mode
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLightMode = body.classList.contains('light-mode');

        // Update icon
        themeIcon.textContent = isLightMode ? '☀️' : '🌙';

        // Save preference to localStorage
        localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
    });

    // Store active profile on click
    const profileLinks = document.querySelectorAll('.perfil a');
    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const img = link.querySelector('img');
            const figcaption = link.querySelector('figcaption');
            if (img && figcaption) {
                const name = figcaption.textContent;
                const image = img.src;
                localStorage.setItem('perfilAtivoNome', name);
                localStorage.setItem('perfilAtivoImagem', image);
            }
        });
    });
});

