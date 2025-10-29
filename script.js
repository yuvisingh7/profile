function greet() {
    alert("Hello! Keep Learning and Building Cool Websites! 🚀");
}

// Scroll animation for sections
const sections = document.querySelectorAll('section, .hero-card');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, {threshold: 0.1});

sections.forEach(section => {
    section.style.animationPlayState = 'paused';
    observer.observe(section);
});
