// 1. FILTERING ENGINE
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// 2. LIGHTBOX INTERACTIVE SYNC TRAVERSAL PROTOCOL
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxDescription = document.getElementById('lightbox-description');
const closeLightbox = document.getElementById('close-lightbox');
const cards = document.querySelectorAll('.gallery-card');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let activeImagesList = [];
let currentIndex = 0;

function updateActiveImageList() {
    activeImagesList = [];
    cards.forEach(card => {
        if(card.closest('.gallery-item').style.display !== 'none') {
            activeImagesList.push(card);
        }
    });
}

cards.forEach(card => {
    card.addEventListener('click', () => {
        updateActiveImageList();
        currentIndex = activeImagesList.indexOf(card);
        showImageInLightbox();
        lightbox.style.display = 'flex';
    });
});

function showImageInLightbox() {
    const targetCard = activeImagesList[currentIndex];
    const imgSrc = targetCard.querySelector('img').getAttribute('src');
    const imgCaption = targetCard.querySelector('h5').innerText;
    const imgDesc = targetCard.querySelector('.small-text').innerText;
    
    lightboxImg.setAttribute('src', imgSrc);
    lightboxCaption.innerText = imgCaption;
    lightboxDescription.innerText = imgDesc;
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % activeImagesList.length;
    showImageInLightbox();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + activeImagesList.length) % activeImagesList.length;
    showImageInLightbox();
});

closeLightbox.addEventListener('click', () => lightbox.style.display = 'none');
lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) lightbox.style.display = 'none';
});