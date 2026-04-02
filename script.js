document.addEventListener('DOMContentLoaded', function() {
    const progressBars = document.querySelectorAll('.skill-progress');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projectModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalClose = document.querySelector('.modal-close');
    const modalCloseBtn = document.querySelector('.modal-close-btn');
    const projectButtons = document.querySelectorAll('.project-btn');

    const observerOptions = {
        threshold: 0.2
    };

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.width = bar.dataset.progress + '%';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    skillsObserver.observe(document.querySelector('.skills'));

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 255, 136, 0.1)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.boxShadow = 'none';
        }
    });

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const placeholder = this.querySelector('.project-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1.1)';
                placeholder.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const placeholder = this.querySelector('.project-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1)';
            }
        });
    });

    function openModal(projectName) {
        const projectData = {
            fixifiedpotvis: {
                title: 'fixifiedpotvis',
                description: 'Уникальный мод для Minecraft 1.21.11',
                features: ['Остановка мобов', 'Изменение сущностей', 'Уникальные механики', 'Красивая графика'],
                version: '1.21.11',
                info: 'Мод изменяет игровую механику, добавляя новые возможности для геймеров. Подходит для одиночной игры и PvP серверов.'
            }
        };

        const data = projectData[projectName];
        if (data) {
            document.getElementById('modalTitle').textContent = data.title;
            document.getElementById('modalDescription').textContent = data.description;
            document.getElementById('modalVersion').textContent = data.version;
            document.getElementById('modalInfo').textContent = data.info;

            const featuresList = document.getElementById('modalFeatures');
            featuresList.innerHTML = '';
            data.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });

            modal.style.display = 'block';
            modalBackdrop.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        modal.style.display = 'none';
        modalBackdrop.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    projectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.project-card');
            const projectName = card.dataset.project;
            openModal(projectName);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    const typeWriterEffect = () => {
        const heroTitle = document.querySelector('.hero-title');
        let currentChar = 0;
        const fullText = heroTitle.textContent;
        const dots = '...';
        let isDeleting = false;

        const type = () => {
            if (isDeleting) {
                heroTitle.textContent = fullText.substring(0, currentChar - 1) + dots;
                currentChar--;
            } else {
                heroTitle.textContent = fullText.substring(0, currentChar) + dots;
                currentChar++;
            }

            if (!isDeleting && currentChar === fullText.length + 3) {
                setTimeout(() => {
                    isDeleting = true;
                    type();
                }, 3000);
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? 50 : 100);
            }
        };

        type();
    };

    setTimeout(typeWriterEffect, 2000);

    console.log('Fixified Portfolio loaded successfully! ✨');
});
