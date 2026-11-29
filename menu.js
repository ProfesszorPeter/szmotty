const header = document.querySelector('.site-header');
let previousScroll = window.scrollY;

window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = Math.max(0, Math.min(window.scrollY, maxScroll));

    if (currentScroll === previousScroll) return;

    header.classList.toggle(
        'is-hidden',
        currentScroll >= header.offsetHeight && currentScroll > previousScroll
    );
    previousScroll = currentScroll;
}, { passive: true });
