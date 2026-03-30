/* =========================================
   មុខងារទាញទិន្នន័យពី Admin មកបង្ហាញលើ Frontend
   ========================================= */
function updateFrontend() {
  // ១. ទាញទិន្នន័យពី LocalStorage (ដែល Admin បានបោះមក)
  const savedData = localStorage.getItem("frontendData");

  if (savedData) {
    const data = JSON.parse(savedData);

    // ២. ចាប់យក Element តាម ID (ត្រូវប្រាកដថា ID ទាំងនេះមានក្នុង HTML Frontend)
    const displayImage = document.getElementById("mainImg");
    const displayPrice = document.getElementById("mainDisplayPrice");
    const displayTitle = document.getElementById("mainDisplayTitle");

    // ៣. បញ្ចូលទិន្នន័យថ្មី
    if (displayImage && data.image) displayImage.src = data.image;
    if (displayPrice && data.price) displayPrice.innerText = "US $" + data.price.toLocaleString();
    if (displayTitle && data.title) displayTitle.innerText = data.title;
  }
}

// ឱ្យវារត់រាល់ពេលបើក Page
window.onload = updateFrontend;

// ឱ្យវារត់ភ្លាមៗ នៅពេល Admin ចុច Save (ក្នុងករណីបើក Tab ពីរទន្ទឹមគ្នា)
window.addEventListener("storage", (e) => {
  if (e.key === "frontendData") {
    updateFrontend();
  }
});