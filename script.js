
"use strict";
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded",()=>{
 const header=document.querySelector(".header");
 const menuButton=document.querySelector(".menu-button");
 const nav=document.querySelector(".nav");
 const updateHeader=()=>header&&header.classList.toggle("is-scrolled",window.scrollY>30);
 updateHeader();window.addEventListener("scroll",updateHeader,{passive:true});
 if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"Close":"Menu";});}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:"0px 0px -8% 0px"});
 document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
});


document.addEventListener("DOMContentLoaded", () => {
  const imageButtons = document.querySelectorAll("[data-full-image]");
  if (!imageButtons.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "作品画像の拡大表示");
  lightbox.innerHTML = `
    <div class="image-lightbox-inner">
      <img src="" alt="">
      <button class="image-lightbox-close" type="button" aria-label="拡大表示を閉じる">×</button>
    </div>`;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".image-lightbox-close");
  let lastFocusedButton = null;

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    lightboxImage.src = "";
    if (lastFocusedButton) lastFocusedButton.focus();
  };

  imageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const previewImage = button.querySelector("img");
      lastFocusedButton = button;
      lightboxImage.src = button.dataset.fullImage;
      lightboxImage.alt = previewImage ? previewImage.alt : "作品画像";
      lightbox.classList.add("is-open");
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
});
