const fadeElements = document.querySelectorAll(".fade-up");

function showOnScroll() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", showOnScroll);
showOnScroll();

const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});




const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");
const nextBtn = document.querySelector(".lightbox .next");
const prevBtn = document.querySelector(".lightbox .prev");

let currentIndex = 0;

galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.style.display = "flex";
        document.body.style.overflow = "hidden"; 
    });
});


function showImage() {
    const imgSrc = galleryItems[currentIndex].getAttribute("src");
    lightboxImg.src = imgSrc;
}


closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
    document.body.style.overflow = "auto";
});


nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    showImage();
});


prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showImage();
});


lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
        document.body.style.overflow = "auto";
    }
});


document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.style.display = "none";
        document.body.style.overflow = "auto";
    }
});


const modal = document.getElementById("modalForm");
const closeModalBtn = document.querySelector(".close-modal");
const form = document.getElementById("bookingForm");


document.querySelectorAll(".btn").forEach(btn => {
  if (btn.textContent.trim() === "Записаться") {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
    });
  }
});


closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});


modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});


form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const surname = form.surname.value.trim();
  const phone = form.phone.value.trim();

  if (name && surname && phone) {
    alert(`Спасибо, ${name}! Ваша заявка принята. Мы свяжемся с вами по номеру ${phone}.`);
    form.reset();
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  } else {
    alert("Пожалуйста, заполните все поля.");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});
