// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn?.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
});

document.querySelectorAll(".mobile-link").forEach(a => {
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

// HERO photo transition (crossfade + subtle zoom)
const images = [
  "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?auto=format&fit=crop&w=2000&q=80"
];

const heroA = document.getElementById("heroA");
const heroB = document.getElementById("heroB");

let idx = 0;
let active = heroA;
let next = heroB;

function setBg(el, url) {
  el.style.backgroundImage = `url("${url}")`;
}

function swap() {
  const nextIdx = (idx + 1) % images.length;

  setBg(next, images[nextIdx]);

  // trigger fade
  next.classList.add("is-active");
  active.classList.remove("is-active");

  // swap refs
  const temp = active;
  active = next;
  next = temp;

  idx = nextIdx;
}

// init
setBg(heroA, images[0]);
setBg(heroB, images[1]); // preload next

// change every 6.5s
setInterval(swap, 6500);
