// ====================== SLIDER ======================
let slideIndex = 0;
showSlides();

function currentSlide(n) {
  slideIndex = n - 1;
  showSlides();
}

function showSlides() {
  let slides = document.getElementsByClassName("slider");
  let dots = document.getElementsByClassName("dot");

  for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  for (let i = 0; i < dots.length; i++) dots[i].classList.remove("active");

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");

  setTimeout(showSlides, 3000);
}

// ====================== MODAL DETAIL WISATA ======================
const modal = document.getElementById("modalDetail");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close-btn");

const wisataData = [
  {
    title: "Bunaken, Sulawesi Utara",
    desc: "Bunaken terkenal dengan keindahan bawah laut dan dinding karang alami.",
    img: "https://images.unsplash.com/photo-1602144586078-7d95c8d7808c?auto=format&fit=crop&w=800",
  },
  {
    title: "Tana Toraja, Sulawesi Selatan",
    desc: "Tana Toraja terkenal dengan budaya unik dan rumah adat Tongkonan.",
    img: "https://images.unsplash.com/photo-1582426007790-f5a2e2392dd3?auto=format&fit=crop&w=800",
  },
  {
    title: "Pulo Cinta, Gorontalo",
    desc: "Pulau berbentuk hati, terkenal sebagai Maldives-nya Indonesia.",
    img: "https://i.pinimg.com/1200x/c6/cd/72/c6cd724655ba33e658392cd032879473.jpg",
  },
  {
    title: "Lembah Lohe, Sulawesi Selatan",
    desc: "Spot diving terbaik dengan pemandangan bawah laut luar biasa.",
    img: "https://i.pinimg.com/1200x/86/f8/eb/86f8eb2f03f288f8174a63298720543f.jpg",
  },
  {
    title: "Banggai, Sulawesi Tengah",
    desc: "Trio Banggai, surga bahari di ujung timur Sulawesi.",
    img: "https://i.pinimg.com/736x/75/33/ff/7533ffbd2ec785b2fce74311097dcb9f.jpg",
  },
  {
    title: "Pantai Dato",
    desc: "Pantai indah dengan pasir putih dan air jernih.",
    img: "https://i.pinimg.com/1200x/08/8f/14/088f144a3c8cf5a74e1286c4b60950be.jpg",
  },
];

document.querySelectorAll(".btn-detail").forEach((btn, i) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    modal.style.display = "flex";
    modalImg.src = wisataData[i].img;
    modalTitle.innerText = wisataData[i].title;
    modalDesc.innerText = wisataData[i].desc;
  });
});

closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};

// ====================== BOOKING FORM ======================
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Buat popup sukses sederhana
  alert("✅ Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.");

  // Reset form
  this.reset();
});

// ====================== HAMBURGER MENU ======================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Tutup otomatis jika klik di luar menu
window.addEventListener("click", (e) => {
  if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove("active");
  }
});

// ====================== SMOOTH SCROLL ======================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }

    // Tutup menu di mode mobile
    if (navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
    }
  });
});
// Perbaiki tinggi slider di mobile agar selalu penuh layar
function adjustSliderHeight() {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
adjustSliderHeight();
window.addEventListener('resize', adjustSliderHeight);
