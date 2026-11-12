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