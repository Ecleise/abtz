import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.mjs';


const swiperElement = document.querySelector('.swiper');
if (swiperElement) {
  const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    spaceBetween: 30,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    scrollbar: {
      el: '.swiper-scrollbar',
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    }
  });
}


const searchToggle = document.getElementById('search-toggle');
const searchContainer = document.getElementById('search-container');
const searchInput = document.getElementById('search-input');

if (searchToggle && searchContainer && searchInput) {
  searchToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    searchContainer.classList.toggle('active');
    if (searchContainer.classList.contains('active')) {
      searchInput.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!searchContainer.contains(e.target) && e.target !== searchToggle) {
      searchContainer.classList.remove('active');
    }
  });
}


function initHeroCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const carouselContainer = document.querySelector('.carousel-container');

 
  if (!slides.length || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const autoSlideInterval = 5000; // 
  let slideTimer;

  function showSlide(index) {
    if (index >= slides.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex = index;
    }

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(nextSlide, autoSlideInterval);
  }

  function stopAutoSlide() {
    if (slideTimer) clearInterval(slideTimer);
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoSlide();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoSlide();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      startAutoSlide();
    });
  });

  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);
  }

  startAutoSlide();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroCarousel);
} else {
  initHeroCarousel();
}

const product = [
  {
    id: 0,
    image: 'https://learning-axis.com/wp-content/uploads/2025/05/gg-1.webp',
    title: 'Z Flip Foldable Mobile',
    price: 120,
  },
  {
    id: 1,
    image: 'https://learning-axis.com/wp-content/uploads/2025/05/hh-2.webp',
    title: 'Air Pods Pro',
    price: 60,
  },
  {
    id: 2,
    image: 'https://learning-axis.com/wp-content/uploads/2025/05/ee-3.webp',
    title: '250D DSLR Camera',
    price: 230,
  },
  {
    id: 3,
    image: 'https://learning-axis.com/wp-content/uploads/2025/05/aa-1.webp',
    title: 'Head Phones',
    price: 100,
  }
];
const categories = [...new Set(product.map((item) => { return item }))]
let i = 0;
document.getElementById('root').innerHTML = categories.map((item) => {
  var { image, title, price } = item;
  return (
    `<div class='box'>
      <div class='img-box'>
        <img class='images' src=${image}></img>
      </div>
      <div class='bottom'>
        <p>${title}</p>
        <h2>$ ${price}.00</h2>` +
        "<button onclick='addtocart(" + (i++) + ")'>Add to cart</button>" +
      `</div>
    </div>`
  )
}).join('')

var cart = [];

function addtocart(a) {
  cart.push({ ...categories[a] });
  displaycart();
}
function delElement(a) {
  cart.splice(a, 1);
  displaycart();
}

const CART_KEY = "cart";

const getCart  = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];
const formatMT = n => n.toLocaleString("pt-PT") + " MT";

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const total = getCart().reduce((soma, item) => soma + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = total;
    el.hidden = total === 0;      // esconde a bolinha se estiver vazio
  });
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.qty++;           // já existe: só aumenta
  else cart.push({ ...product, qty: 1 }); // novo: adiciona
  saveCart(cart);
}

// Um único "ouvinte" para todos os botões (funciona bem com o Swiper em loop)
document.addEventListener("click", e => {
  const btn = e.target.closest(".add-to-cart");
  if (!btn) return;
  addToCart({
    id: btn.dataset.id,
    name: btn.dataset.name,
    price: Number(btn.dataset.price),
    img: btn.dataset.img
  });
});

updateCartCount(); // ao abrir qualquer página

