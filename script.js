alert("Script berhasil terhubung!");
const menu = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");

menu.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        // hapus menu aktif
        menu.forEach(item => item.classList.remove("active"));

        // aktifkan menu yang diklik
        this.classList.add("active");

        // ambil tujuan
        const target = this.getAttribute("href").substring(1);

        // sembunyikan semua halaman
        pages.forEach(page => {
            page.classList.remove("active");
        });

        // tampilkan halaman tujuan
        document.getElementById(target).classList.add("active");

    });

});

const galleryImages = document.querySelectorAll(".debut-gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

const fills = document.querySelectorAll(".fill");

function animateSkills() {

    fills.forEach(fill => {

        const target = fill.dataset.width;

        fill.style.width = target;

    });

}

document.querySelector('a[href="#skills"]').addEventListener("click", () => {

    fills.forEach(fill => {

        fill.style.width = "0";

    });

    setTimeout(animateSkills, 200);

});

// =========================
// MY BIAS FILTER
// =========================

const tabs = document.querySelectorAll(".tab-btn");
const galleries = document.querySelectorAll(".bias-gallery");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        // Hapus class active dari semua tombol
        tabs.forEach(btn => btn.classList.remove("active"));

        // Tambahkan active ke tombol yang diklik
        tab.classList.add("active");

        // Sembunyikan semua gallery
        galleries.forEach(gallery => {
            gallery.classList.remove("active");
        });

        // Tampilkan gallery yang dipilih
        const target = document.getElementById(tab.dataset.bias);

        if (target) {
            target.classList.add("active");
        }

    });

});

// =========================
// BIAS LIGHTBOX
// =========================

const biasImages = document.querySelectorAll(".bias-gallery img");

const biasLightbox = document.querySelector(".bias-lightbox");

const biasImg = document.querySelector(".bias-lightbox-img");

const biasClose = document.querySelector(".bias-close");

biasImages.forEach(image => {

    image.addEventListener("click", () => {

        biasLightbox.classList.add("active");

        biasImg.src = image.src;

    });

});

biasClose.addEventListener("click", () => {

    biasLightbox.classList.remove("active");

});

biasLightbox.addEventListener("click", (e) => {

    if (e.target === biasLightbox) {

        biasLightbox.classList.remove("active");

    }

});

// =========================
// QUOTES
// =========================

const quotes = [

    {
        text: "Dream big, stay humble, and never stop learning.",
        author: "Unknown"
    },

    {
        text: "Stars can't shine without darkness.",
        author: "Unknown"
    },

    {
        text: "Everything you can imagine is real.",
        author: "Pablo Picasso"
    },

    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },

    {
        text: "Happiness depends upon ourselves.",
        author: "Aristotle"
    }

];

let quoteIndex = 0;

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

function showQuote() {

    quoteText.textContent = `"${quotes[quoteIndex].text}"`;

    quoteAuthor.textContent = "— " + quotes[quoteIndex].author;

}

document.getElementById("nextQuote").addEventListener("click", () => {

    quoteIndex++;

    if (quoteIndex >= quotes.length) {

        quoteIndex = 0;

    }

    showQuote();

});

document.getElementById("prevQuote").addEventListener("click", () => {

    quoteIndex--;

    if (quoteIndex < 0) {

        quoteIndex = quotes.length - 1;

    }

    showQuote();

});

showQuote();

// =========================
// INTRO
// =========================

const intro = document.getElementById("intro");
const enterBtn = document.getElementById("enterBtn");
const bgMusic = document.getElementById("bgMusic");

enterBtn.addEventListener("click", () => {

    // Putar musik
    bgMusic.play().catch(err => {
        console.log("Audio gagal diputar:", err);
    });

    // Hilangkan intro
    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";

        // Pastikan halaman Home aktif
        pages.forEach(page => page.classList.remove("active"));
        document.getElementById("home").classList.add("active");

    }, 800);

});

// ==========================
// CUSTOM CURSOR
// ==========================

const cursor = document.querySelector(".cursor");
const cursor2 = document.querySelector(".cursor2");

console.log(cursor);
console.log(cursor2);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursor2.style.left = e.clientX + "px";
    cursor2.style.top = e.clientY + "px";

});

// ==========================
// SCROLL PROGRESS
// ==========================

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ==========================
// FLOATING AMBIENT
// ==========================

const ambient = document.getElementById("ambient");

function createParticle() {

    const particle = document.createElement("div");

    particle.className = "particle";

    const size = Math.random() * 8 + 4;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * window.innerWidth + "px";

    particle.style.animationDuration =
        (12 + Math.random() * 8) + "s";

    ambient.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 20000);

}

setInterval(createParticle, 700);