// Tab functionality for records page
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching for registros.html
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            const targetPanel = document.getElementById(tabId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
    
    // Tab switching for categorias.html winners
    const winTabBtns = document.querySelectorAll('[data-win-tab]');
    const winnersPanels = document.querySelectorAll('.winners-panel');
    
    winTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-win-tab');
            
            winTabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            winnersPanels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            const targetPanel = document.getElementById(tabId + '-winners');
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
    
    // Portfolio filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = 'fadeInUp 0.6s ease both';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Search functionality for participants table
    const searchInput = document.querySelector('.participants-search input');
    const searchSelect = document.querySelector('.participants-search select');
    const searchBtn = document.querySelector('.btn-search');
    const tableRows = document.querySelectorAll('.participants-table tbody tr');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', filterParticipants);
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                filterParticipants();
            }
        });
        if (searchSelect) {
            searchSelect.addEventListener('change', filterParticipants);
        }
    }
    
    function filterParticipants() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCountry = searchSelect ? searchSelect.value : 'all';
        
        tableRows.forEach(row => {
            const cells = row.querySelectorAll('td');
            const name = cells[0].textContent.toLowerCase();
            const country = cells[1].textContent.toLowerCase();
            const category = cells[2].textContent.toLowerCase();
            const project = cells[3].textContent.toLowerCase();
            
            const matchesSearch = name.includes(searchTerm) || 
                                  project.includes(searchTerm) || 
                                  category.includes(searchTerm);
            
            const matchesCountry = selectedCountry === 'all' || 
                                   country.toLowerCase().includes(selectedCountry.toLowerCase());
            
            if (matchesSearch && matchesCountry) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }
    
    // Load more button
    const loadMoreBtn = document.querySelector('.btn-load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.textContent = 'Cargando...';
            this.style.opacity = '0.6';
            
            setTimeout(() => {
                this.textContent = 'No hay más proyectos';
                this.disabled = true;
                this.style.opacity = '0.4';
                this.style.cursor = 'not-allowed';
            }, 1500);
        });
    }
    
    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    
    // Add scroll-reveal class to elements
    const elementsToReveal = document.querySelectorAll('.stat-item, .category-card, .prize-card, .guideline-item, .winner-item, .team-member, .recognition-item, .project-item');
    elementsToReveal.forEach(el => {
        el.classList.add('scroll-reveal');
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-category');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Criterios detallados modal functionality for categorias.html
    const categoryCards = document.querySelectorAll('.category-card');
    const modal = document.getElementById('criteria-modal');
    const modalContent = document.getElementById('modal-criteria-content');
    const modalClose = document.querySelector('.modal-close');
    
    const criteriaData = {
        mobile: {
            title: 'Criterios Detallados - Aplicaciones Móviles',
            content: `
                <h3>Requisitos Técnicos</h3>
                <ul>
                    <li><strong>Plataformas:</strong> iOS 14+, Android 8.0+ (API 26+), o multiplataforma compatible</li>
                    <li><strong>Arquitectura:</strong> Clean Architecture / MVVM / MVP recomendado</li>
                    <li><strong>Performance:</strong> Tiempo de carga < 2 segundos, uso eficiente de memoria y batería</li>
                    <li><strong>Testing:</strong> Cobertura mínima del 70% con pruebas unitarias y de integración</li>
                </ul>
                <h3>Criterios de Evaluación</h3>
                <ul>
                    <li>Experiencia de usuario intuitiva y accesible (WCAG 2.1 AA)</li>
                    <li>Innovación en funcionalidades y solución de problemas</li>
                    <li>Calidad del diseño UI/UX (animaciones, transiciones, feedback visual)</li>
                    <li>Seguridad de datos y cumplimiento de políticas de privacidad</li>
                    <li>Integración con APIs nativas (cámara, GPS, notificaciones, etc.)</li>
                </ul>
                <h3>Entrega Esperada</h3>
                <ul>
                    <li>Código fuente completo en repositorio público</li>
                    <li>APK o IPA compilado listo para instalación</li>
                    <li>Documentación técnica y manual de usuario</li>
                    <li>Video demostrativo de 2-3 minutos mostrando funcionalidades principales</li>
                </ul>`
        },
        desktop: {
            title: 'Criterios Detallados - Aplicaciones Desktop',
            content: `
                <h3>Requisitos Técnicos</h3>
                <ul>
                    <li><strong>Plataformas:</strong> Windows 10+, macOS 10.15+, o Linux (Ubuntu 20.04+)</li>
                    <li><strong>Arquitectura:</strong> Modular y escalable, patrones MVVM/Redux recomendados</li>
                    <li><strong>Performance:</strong> Tiempo de inicio < 3 segundos, uso eficiente de recursos</li>
                    <li><strong>Instalador:</strong> Debe incluir instalador automático (.exe, .dmg, .deb) con dependencias</li>
                </ul>
                <h3>Criterios de Evaluación</h3>
                <ul>
                    <li>Interfaz de usuario profesional y responsive</li>
                    <li>Integración con el sistema operativo (tray, notificaciones, atajos)</li>
                    <li>Funcionalidades offline y sincronización de datos</li>
                    <li>Calidad del código y documentación técnica</li>
                    <li>Capacidad de multiusuario y gestión de perfiles</li>
                </ul>
                <h3>Entrega Esperada</h3>
                <ul>
                    <li>Código fuente con instrucciones de compilación e instalación</li>
                    <li>Ejecutable instalable para cada plataforma soportada</li>
                    <li>Manual de usuario en PDF con screenshots</li>
                    <li>Video demostrativo de 3-5 minutos con flujo completo de uso</li>
                </ul>`
        },
        web: {
            title: 'Criterios Detallados - Aplicaciones Web',
            content: `
                <h3>Requisitos Técnicos</h3>
                <ul>
                    <li><strong>Navegadores:</strong> Chrome 90+, Firefox 88+, Safari 14+, Edge 90+</li>
                    <li><strong>Hosting:</strong> Debe estar desplegado en servidor accesible (Vercel, Netlify, Heroku, etc.)</li>
                    <li><strong>Responsive:</strong> Diseño adaptable a móvil, tablet y desktop</li>
                    <li><strong>Performance:</strong> Core Web Vitals > 90 en PageSpeed Insights</li>
                </ul>
                <h3>Criterios de Evaluación</h3>
                <ul>
                    <li>Accesibilidad (WCAG 2.1 AA) y usabilidad</li>
                    <li>Diseño moderno con animaciones y transiciones suaves</li>
                    <li>Arquitectura escalable (microservicios, serverless, APIs REST/GraphQL)</li>
                    <li>Seguridad (HTTPS, CORS, inyección de código, CSRF)</li>
                    <li>SEO optimizado y meta tags completos</li>
                    <li>Progressive Web App (PWA) con soporte offline</li>
                </ul>
                <h3>Entrega Esperada</h3>
                <ul>
                    <li>URL del sitio desplegado y funcionando</li>
                    <li>Código fuente en repositorio público con README</li>
                    <li>Documentación de la API (si aplica)</li>
                    <li>Video demostrativo o tour interactivo de la aplicación</li>
                </ul>`
        }
    };
    
    categoryCards.forEach(card => {
        const btn = card.querySelector('.btn-category');
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const categoryClass = Array.from(card.classList).find(cls => ['mobile', 'desktop', 'web'].includes(cls));
                if (categoryClass && criteriaData[categoryClass]) {
                    document.getElementById('modal-criteria-title').textContent = criteriaData[categoryClass].title;
                    modalContent.innerHTML = criteriaData[categoryClass].content;
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        }
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Animated counters for stats
    const statNumbers = document.querySelectorAll('.stat-item h3');
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = parseInt(target.replace(/\D/g, '')) / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= parseInt(target.replace(/\D/g, ''))) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (target.includes('+') ? '+' : '');
            }
        }, 30);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const originalText = stat.textContent;
                    animateCounter(stat, originalText);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Continuous float animation for cards on hover
    const cards = document.querySelectorAll('.prize-card, .category-card, .portfolio-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'float 3s ease-in-out infinite';
        });
        card.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
});