const galleryLinks = Array.from(document.querySelectorAll('.gallery-grid a'));
const viewer = document.querySelector('.gallery-viewer');
const viewerImage = viewer.querySelector('.gallery-viewer-image');
const position = viewer.querySelector('.gallery-viewer-position');
let currentIndex = 0;

function showGalleryImage(index) {
    currentIndex = (index + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[currentIndex];
    viewerImage.src = link.href;
    viewerImage.alt = link.querySelector('img').alt;
    position.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
}

if (typeof viewer.showModal === 'function') {
    galleryLinks.forEach((link, index) => {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

            event.preventDefault();
            showGalleryImage(index);
            viewer.showModal();
        });
    });

    viewer.querySelector('.gallery-viewer-previous').addEventListener('click', () => {
        showGalleryImage(currentIndex - 1);
    });
    viewer.querySelector('.gallery-viewer-next').addEventListener('click', () => {
        showGalleryImage(currentIndex + 1);
    });

    viewer.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showGalleryImage(currentIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showGalleryImage(currentIndex + 1);
        }
    });

    viewer.addEventListener('close', () => {
        viewerImage.removeAttribute('src');
    });
}
