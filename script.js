/* =============================================
   EduAI — Interactive Script
   2.0.0 Redesign
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Nav Toggle ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active_mobile');
        });
    }

    // --- Demo Chat Functionality ---
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const sendBtn = document.getElementById('sendBtn');

    if (chatInput && sendBtn && chatMessages) {
        const responses = [
            "Bu juda yaxshi savol! Matematika bo'yicha yordam bera olaman. Misolni yuboring.",
            "Ingliz tilini o'rganishda Speaking juda muhim. Keling, gaplashamiz!",
            "Sizning zaif mavzulaingizni aniqladim. Bugun kvadrat tenglamalarni takrorlashni maslahat beraman.",
            "EduAI — har bir o‘quvchiga individual yondashuvchi shaxsiy AI o‘qituvchidir."
        ];

        const addMessage = (text, isUser = false) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
            messageDiv.innerHTML = `
                <div class="message-avatar">${isUser ? 'Siz' : 'AI'}</div>
                <div class="message-content">
                    <p>${text}</p>
                </div>
            `;
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const handleSend = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            addMessage(text, true);
            chatInput.value = '';

            // Simulate AI thinking
            setTimeout(() => {
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomResponse, false);
            }, 1000);
        };

        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.feature-card, .audience-card, .section-header');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(el);
    });

    // --- Registration Form Simulation ---
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = registerForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Yuklanmoqda...';
            btn.disabled = true;

            const name = document.getElementById('regName').value;
            const role = document.getElementById('regRole').value;
            const password = document.getElementById('regPassword').value;

            // Role-based password validation
            const rolePasswords = {
                'student': 'admin12345',
                'parent': 'user12345',
                'teacher': 'TEACHER12345'
            };

            const roleNames = {
                'student': "O'quvchi",
                'parent': "Ota-ona",
                'teacher': "O'qituvchi"
            };

            if (password !== rolePasswords[role]) {
                alert(`Xato parol! ${roleNames[role]} sifatida kirish uchun maxsus parolni yozing.`);
                btn.innerText = 'Hisob ochish';
                btn.disabled = false;
                return;
            }
            
            setTimeout(() => {
                localStorage.setItem('eduai_user', name);
                localStorage.setItem('eduai_role', role);

                // Redirect to dynamic dashboards
                if (role === 'student') window.location.href = 'dashboard.html';
                else if (role === 'parent') window.location.href = 'dashboard-parent.html';
                else if (role === 'teacher') window.location.href = 'dashboard-teacher.html';
            }, 1000);
        });
    }

    // --- Smooth Scroll for links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const position = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: position,
                    behavior: 'smooth'
                });
            }
        });
    });

});
