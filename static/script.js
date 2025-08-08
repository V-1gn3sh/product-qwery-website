document.addEventListener('DOMContentLoaded', () => {
    // Useless search bar functionality
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const searchTerm = document.getElementById('search-input').value;
            alert(`Searching for "${searchTerm}"... No results found!`);
        });
    }

    // Useless Add to Cart functionality on product page
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            alert('This item has been added to a fake cart.');
        });
    }

    // Carousel functionality
    const carouselItems = document.querySelector('.carousel-items');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    let currentIndex = 0;

    if (carouselItems) {
        const totalItems = carouselItems.children.length;

        rightArrow.addEventListener('click', () => {
            if (currentIndex < totalItems - 1) {
                currentIndex++;
            } else {
                currentIndex = 0; // Loop back to the start
            }
            updateCarousel();
        });

        leftArrow.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = totalItems - 1; // Loop to the end
            }
            updateCarousel();
        });

        function updateCarousel() {
            const offset = -currentIndex * 100;
            carouselItems.style.transform = `translateX(${offset}%)`;
        }
    }

    // Functionality for the new horizontal carousel
    const track = document.querySelector('.carousel-track');
    const leftButton = document.querySelector('.scroll-arrow.left');
    const rightButton = document.querySelector('.scroll-arrow.right');

    if (track) {
        rightButton.addEventListener('click', () => {
            track.scrollBy({ left: 300, behavior: 'smooth' });
        });

        leftButton.addEventListener('click', () => {
            track.scrollBy({ left: -300, behavior: 'smooth' });
        });
    }
});