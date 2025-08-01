document.addEventListener("DOMContentLoaded", () => {
  const saveButtons = document.querySelectorAll(".save-btn");
  const toastContainer = document.getElementById("toastContainer");

  if (!saveButtons.length) return;

  let savedTrips = JSON.parse(localStorage.getItem("wishlist")) || [];

  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function toggleTripSave(button, tripData) {
    const isSaved = savedTrips.some(trip => trip.title === tripData.title);
    if (isSaved) {
      savedTrips = savedTrips.filter(trip => trip.title !== tripData.title);
      button.classList.remove("saved");
      showToast("Trip removed from Wishlist");
    } else {
      savedTrips.push(tripData);
      button.classList.add("saved");
      showToast("Trip saved! Check Wishlist");
    }
    localStorage.setItem("wishlist", JSON.stringify(savedTrips));
  }

  saveButtons.forEach(button => {
    const card = button.closest(".news-card");
    if (!card) return;

    const title = card.querySelector("h3")?.textContent.trim();
    const description = card.querySelector("p")?.textContent.trim();
    const image = card.querySelector("img")?.getAttribute("src");

    if (!title || !description || !image) return;

    const tripData = { title, description, image };

    if (savedTrips.find(trip => trip.title === title)) {
      button.classList.add("saved");
    }

    button.addEventListener("click", () => {
      toggleTripSave(button, tripData);
    });
  });
});
