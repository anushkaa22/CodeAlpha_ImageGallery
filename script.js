const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const imageCounter = document.getElementById("imageCounter");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const allImages = Array.from(galleryItems);
let visibleImages = [...allImages];
let currentIndex = 0;

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;
        visibleImages = allImages.filter(item =>
            category === "all" || item.dataset.category === category
        );

        allImages.forEach(item => {
            item.classList.toggle("hidden", !visibleImages.includes(item));
        });
    });
});

function openLightbox(index) {
    currentIndex = index;

    const selectedItem = visibleImages[currentIndex];
    const image = selectedItem.querySelector("img");
    const title = selectedItem.querySelector("h3").textContent;
    const category = selectedItem.dataset.category;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = title;
    lightboxCategory.textContent =
        category.charAt(0).toUpperCase() + category.slice(1);
    imageCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

allImages.forEach(item => {
    item.addEventListener("click", () => {
        const index = visibleImages.indexOf(item);
        if (index !== -1) openLightbox(index);
    });
});

function showNextImage() {
    if (visibleImages.length === 0) return;

    currentIndex = (currentIndex + 1) % visibleImages.length;
    openLightbox(currentIndex);
}

function showPreviousImage() {
    if (visibleImages.length === 0) return;

    currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    openLightbox(currentIndex);
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPreviousImage);
closeBtn.addEventListener("click", closeLightbox);

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showNextImage();
    if (event.key === "ArrowLeft") showPreviousImage();
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
});
