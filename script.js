document.addEventListener('DOMContentLoaded', () => {

    let slideIndex = 1;
    const slides = document.getElementsByClassName("mySlides");

    if (slides.length > 0) {
        showSlides(slideIndex);
        setInterval(() => { plusSlides(1); }, 5000);
    }

    window.plusSlides = function (n) { showSlides(slideIndex += n); }
    window.currentSlide = function (n) { showSlides(slideIndex = n); }

    function showSlides(n) {
        if (n > slides.length) { slideIndex = 1 }
        if (n < 1) { slideIndex = slides.length }
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[slideIndex - 1].style.display = "block";
    }
});

const filterButtons = document.querySelectorAll('.filter-btn');
const artCards = document.querySelectorAll('.item-box');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');
        const selectedCategory = button.getAttribute('data-filter');

        artCards.forEach(card => {
            if (selectedCategory === 'all' || card.classList.contains(selectedCategory)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
