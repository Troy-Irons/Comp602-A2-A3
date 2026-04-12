// Theme change

const bg = document.querySelector('.bg')
let isDark = true

bg.addEventListener('click', bgChange)
const allParagraphs = document.querySelectorAll('p')

function bgChange() {
    document.body.classList.add('disable-transitions')

    if (isDark) {
        document.body.classList.add('light')
        bg.querySelector('i').className = 'bi bi-sun'
        isDark = false
    } else {
        document.body.classList.remove('light')
        bg.querySelector('i').className = 'bi bi-moon'
        isDark = true
    }

        setTimeout(() => {
        document.body.classList.remove('disable-transitions')
    }, 50)
}

// Scroll

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
});

const scroll = document.querySelectorAll('.hidden')
scroll.forEach((el) => observer.observe(el));