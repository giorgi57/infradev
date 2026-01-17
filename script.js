// AOS ანიმაცია
AOS.init({ duration: 800, once: true });

// დღის და ღამის რეჟიმი
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeToggle.innerText = isLight ? '🌙' : '🌓';
});

// შენახული თემის ჩატვირთვა
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    themeToggle.innerText = '🌙';
}

// აკორდეონის ფუნქცია
function toggleService(element) {
    const item = element.parentElement;
    item.classList.toggle('active');
}

// ნავიგაციის სტილი სქროლისას
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '12px 0';
        nav.style.background = 'rgba(var(--bg), 0.9)';
    } else {
        nav.style.padding = '20px 0';
    }
});