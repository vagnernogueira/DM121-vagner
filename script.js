// Navegação vertical - highlight do link ativo baseado no scroll
document.addEventListener('DOMContentLoaded', function() {
    const verticalNavLinks = document.querySelectorAll('.vertical-nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Função para atualizar o link ativo
    function updateActiveLink() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        verticalNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Scroll suave ao clicar nos links
    verticalNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Atualizar link ativo no scroll
    window.addEventListener('scroll', updateActiveLink);
    
    // Atualizar link ativo ao carregar a página
    updateActiveLink();

    // Toggle do tema (opcional - pode ser implementado depois)
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            // Aqui você pode adicionar lógica para salvar a preferência no localStorage
        });
    }
});
