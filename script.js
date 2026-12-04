
const typingText = document.getElementById("typing-text");

if (typingText) {
    const words = [
        "BCA Student",
        "Web Developer",
        "Programmer",
        "Future Software Developer"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    function typeEffect() {
        const currentWord = words[wordIndex];

        typingText.textContent = currentWord.substring(0, charIndex);

        if (!deleting) {
            charIndex++;

            if (charIndex > currentWord.length) {
                deleting = true;
                setTimeout(typeEffect, 1000);
                return;
            }
        } else {
            charIndex--;

            if (charIndex < 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                charIndex = 0;
            }
        }

        setTimeout(typeEffect, deleting ? 60 : 120);
    }

    typeEffect();
}

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        backToTop.style.display =
            window.scrollY > 200 ? "block" : "none";
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.textContent = "🌙 Dark Mode";
        } else {
            themeToggle.textContent = "☀️ Light Mode";
        }
    });
}

// Animated typing effect

const typingText = document.getElementById("typing-text");

if (typingText) {
    const words = [
        "BCA Student",
    ];

    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (deleting) {
            letterIndex--;
        } else {
            letterIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, letterIndex);

        let speed = deleting ? 60 : 110;

        if (!deleting && letterIndex === currentWord.length) {
            deleting = true;
            speed = 1200;
        } else if (deleting && letterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Reveal animation while scrolling
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Automatic current year
document.getElementById("year").textContent =
    new Date().getFullYear();
