document.addEventListener('DOMContentLoaded', function() {
    const text = document.querySelector('.wave-text');
    const textContent = text.textContent;
    text.innerHTML = '';

    for (let i = 0; i < textContent.length; i++) {
        const span = document.createElement('span');
        span.textContent = textContent[i];
        if (textContent[i] === ' ') {
            span.style.width = '0.0em';
        }
        span.style.animationDelay = `${i * 0.1}s`;
        text.appendChild(span);
    }
});

document.addEventListener('contextmenu', function(e) {
  if (e.target.tagName === 'IMG') {
    e.preventDefault();
  }
});

const slides = document.querySelectorAll('#galeria-clientes .slide');
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll("#galeria-clientes .slide");
  const prevBtn = document.querySelector("#galeria-clientes .prev");
  const nextBtn = document.querySelector("#galeria-clientes .next");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });

  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 5000);

  showSlide(currentIndex);
});

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("show");
});

