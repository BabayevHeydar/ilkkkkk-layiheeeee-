// Şəkil məlumatlarını ehtiva edən massiv
const photos = [
    // 1-ci kataloq: Qeyri-adi quş və heyvanlar
    { src: 'Tucan.jpg', alt: 'Tukan quşu', date: '14 Okt 2020', views: '16,100' },
    { src: 'chita.jpg', alt: 'Çita heyvanı', date: '12 Okt 2020', views: '12,460' },

    // 2-ci kataloq: Doberman və Bengal
    { src: 'doberman.jpg', alt: 'Doberman iti', date: '18 Okt 2020', views: '9,906' },
    { src: 'bengal.jpg', alt: 'Benqal pişiyi', date: '3 Avq 2020', views: '21,204' },
    
    // 3-cü kataloq: Savannah və Floppa
    { src: 'savannah.jpg', alt: 'Savannah pişiyi', date: '12 Okt 2020', views: '12,460' },
    { src: 'floppa.jpg', alt: 'Floppa pişiyi', date: '12 Okt 2020', views: '12,460' },
    
    // 4-cü kataloq: Əlavə şəkillər
    { src: 'at.jpg', alt: 'At şəkli', date: '12 Okt 2020', views: '12,460' },
    { src: 'delfin.jpg', alt: 'Delfin şəkli', date: '12 Okt 2020', views: '12,460' },
];

const photosPerPage = 2; // Hər səhifədə 2 şəkil
let currentPage = 1;
const totalPages = Math.ceil(photos.length / photosPerPage);

const gallery = document.querySelector('.photo-gallery');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageInfo = document.getElementById('current-page');
const totalPageInfo = document.getElementById('total-pages');
const pageNumbersContainer = document.getElementById('page-numbers');

// Səhifəyə uyğun şəkilləri göstərmək üçün funksiya
function displayPhotos() {
    gallery.innerHTML = ''; // Qalereyanı təmizlə
    
    const startIndex = (currentPage - 1) * photosPerPage;
    const endIndex = startIndex + photosPerPage;
    const currentPhotos = photos.slice(startIndex, endIndex);

    currentPhotos.forEach(photo => {
        const photoCard = document.createElement('div');
        photoCard.classList.add('photo-card');
        
        photoCard.innerHTML = `
            <img src="${photo.src}" alt="${photo.alt}">
            <div class="photo-details">
                <span class="date">${photo.date}</span>
                <span class="views">${photo.views} baxış</span>
            </div>
        `;
        gallery.appendChild(photoCard);
    });

    pageInfo.textContent = currentPage;
}

// Səhifə nömrələrini yaratmaq üçün funksiya
function setupPagination() {
    pageNumbersContainer.innerHTML = ''; // Nömrələri təmizlə
    
    for (let i = 1; i <= totalPages; i++) {
        const pageNumber = document.createElement('span');
        pageNumber.classList.add('page-number');
        if (i === currentPage) {
            pageNumber.classList.add('active');
        }
        pageNumber.textContent = i;
        pageNumber.addEventListener('click', () => {
            currentPage = i;
            displayPhotos();
            updatePaginationButtons();
        });
        pageNumbersContainer.appendChild(pageNumber);
    }
}

// Səhifələmə düymələrini yeniləmək üçün funksiya
function updatePaginationButtons() {
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    const pageNumbers = document.querySelectorAll('.page-number');
    pageNumbers.forEach(number => {
        number.classList.remove('active');
        if (parseInt(number.textContent) === currentPage) {
            number.classList.add('active');
        }
    });
}

// Düymələrə click hadisəsi əlavə etmək
nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        displayPhotos();
        updatePaginationButtons();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayPhotos();
        updatePaginationButtons();
    }
});

// Səhifə yüklənəndə funksiyaları işə sal
totalPageInfo.textContent = totalPages;
displayPhotos();
setupPagination();
updatePaginationButtons();