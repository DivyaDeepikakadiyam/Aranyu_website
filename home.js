document.addEventListener("DOMContentLoaded", function () {
  const serviceIcons = document.querySelectorAll(".service-icon");
  const searchBars = document.querySelectorAll(".search-bar");
  const searchButtons = document.querySelectorAll(".search-btn");

  // Set initial visible bar to "packages"
  showSearchBar("packages");

  // Handle icon click to switch form
  serviceIcons.forEach((icon) => {
    icon.addEventListener("click", function (e) {
      e.preventDefault();

      serviceIcons.forEach((el) => el.classList.remove("active"));
      this.classList.add("active");

      const selectedService = this.getAttribute("data-service");
      showSearchBar(selectedService);
    });
  });

  // Handle search button click
  searchButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const service = this.getAttribute("data-service");
      let selectedId = "";
      let selectElement = null;

      // Get the selected ID based on service type
      switch(service) {
        case "packages":
          selectElement = document.getElementById("package-select");
          break;
        case "hotels":
          selectElement = document.getElementById("hotel-select");
          break;
        case "transport":
          selectElement = document.getElementById("transport");
          break;
        case "devotional":
          selectElement = document.getElementById("devotional-select");
          break;
        case "camping":
          selectElement = document.getElementById("camping-type");
          break;
      }

      if (selectElement && selectElement.selectedIndex > 0) {
        selectedId = selectElement.options[selectElement.selectedIndex].value;
      }

      const pageMap = {
        packages: "packages.html",
        hotels: "hotels.html",
        transport: "transport.html",
        devotional: "devotional.html",
        camping: "camping.html",
      };

      const targetPage = pageMap[service];

      if (targetPage) {
        // Pass the selected ID as URL parameter if one was selected
        if (selectedId) {
          window.location.href = `${targetPage}?id=${selectedId}`;
        } else {
          window.location.href = targetPage;
        }
      } else {
        alert("Unknown service selected.");
      }
    });
  });

  // Show only selected search bar
  function showSearchBar(service) {
    searchBars.forEach((bar) => {
      const match = bar.getAttribute("data-service") === service;
      bar.classList.toggle("active", match);
    });
  }
});



