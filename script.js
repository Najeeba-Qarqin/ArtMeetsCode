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

const projects = [
    {
        name: "Tribute Page",
        github: "https://github.com/Najeeba-Qarqin/TributePage",
        demo: "https://najeeba-qarqin.github.io/TributePage/"
    },
    {
        name: "Product Landing Page",
        github: "https://github.com/Najeeba-Qarqin/ProductLandingPage",
        demo: "https://najeeba-qarqin.github.io/ProductLandingPage/"
    },
    {
        name: "Portfolio (HTML & CSS)",
        github: "https://github.com/Najeeba-Qarqin/Portfolio",
        demo: "https://najeeba-qarqin.github.io/Portfolio/"
    },
    {
        name: "Palindrome Checker",
        github: "https://github.com/Najeeba-Qarqin/palindromeChecker",
        demo: "https://najeeba-qarqin.github.io/palindromeChecker/"
    },
    {
        name: "Roman Numeral Converter",
        github: "https://github.com/Najeeba-Qarqin/romanNumeralConverter",
        demo: "https://najeeba-qarqin.github.io/romanNumeralConverter/"
    },
    {
        name: "Telephone Number Validator",
        github: "https://github.com/Najeeba-Qarqin/Telephone-number-validator-",
        demo: "https://najeeba-qarqin.github.io/Telephone-number-validator-/"
    },
    {
        name: "Cash Register",
        github: "https://github.com/Najeeba-Qarqin/CashRegister",
        demo: "https://najeeba-qarqin.github.io/CashRegister/"
    },
    {
        name: "Pokemon Search App",
        github: "https://github.com/Najeeba-Qarqin/Pokemon-search-app",
        demo: "https://najeeba-qarqin.github.io/Pokemon-search-app/"
    },
    {
        name: "Personal Portfolio (JavaScript)",
        github: "https://github.com/Najeeba-Qarqin/Portfolio-JS",
        demo: "https://najeeba-qarqin.github.io/Portfolio-JS/"
    },
    {
        name: "Random Quote Machine",
        github: "https://github.com/Najeeba-Qarqin/random-quote-machine",
        demo: "https://lively-froyo-eed4af.netlify.app/"
    },
    {
        name: "Markdown Previewer",
        github: "https://github.com/Najeeba-Qarqin/MarkdownPreviewer/tree/Markdown",
        demo: "https://profound-clafoutis-1fcdca.netlify.app/"
    },
    {
        name: "ArgHotel",
        github: "https://github.com/Qarqin/ArgHotel",
        demo: "https://arg-hotel.netlify.app/"
    }
];

const container = document.getElementById("projects-container");

if (container) {
    container.innerHTML = projects.map((project, index) => `
        <article class="project-card">
            <span class="project-number">PROJECT ${String(index + 1).padStart(2, "0")}</span>

            <h3>${project.name}</h3>

            <div class="project-links">
                ${project.demo ? `
                    <a href="${project.demo}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="project-btn">
                       Live Demo
                    </a>
                ` : ""}

                <a href="${project.github}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="github-btn">
                   GitHub
                </a>
            </div>
        </article>
    `).join("");
}

const form = document.getElementById('contactForm');
if (form) {
    const username = document.getElementById('username');
    const useremail = document.getElementById('useremail');
    const usermessage = document.getElementById('usermessage');
    const successBox = document.getElementById('successBox');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        if (username.value.trim().length < 3) {
            username.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            username.parentElement.classList.remove('invalid');
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(useremail.value.trim())) {
            useremail.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            useremail.parentElement.classList.remove('invalid');
        }

        if (usermessage.value.trim() === '') {
            usermessage.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            usermessage.parentElement.classList.remove('invalid');
        }

        if (isValid) {
            successBox.style.display = 'block';
            form.reset();
            setTimeout(() => { successBox.style.display = 'none'; }, 4000);
        }
    });
};