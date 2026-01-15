window.addEventListener("scroll", function () {
  const header = document.getElementById("main-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Add any shop-specific functionality here
document.addEventListener("DOMContentLoaded", function () {
  // Placeholder for shop page interactions
  console.log("Shop page loaded");
});

document.addEventListener("DOMContentLoaded", function () {
  const sideDrawer = document.getElementById("sideDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const drawerTitle = document.getElementById("drawerTitle");
  const sortContent = document.getElementById("sortContent");
  const filterContent = document.getElementById("filterContent");
  const applyBtn = document.querySelector(".apply-btn");

  // 1. Function to open drawer
  window.openDrawer = function (type) {
    sideDrawer.classList.add("open");
    drawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll

    if (type === "sort") {
      drawerTitle.innerText = "SORT BY";
      sortContent.classList.add("active");
      filterContent.classList.remove("active");
    } else {
      drawerTitle.innerText = "FILTER";
      filterContent.classList.add("active");
      sortContent.classList.remove("active");
    }
  };

  // 2. Function to close drawer
  window.closeDrawer = function () {
    sideDrawer.classList.remove("open");
    drawerOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Restore scroll
  };

  // 3. Apply Button Functionality
  if (applyBtn) {
    applyBtn.addEventListener("click", function () {
      // Add a temporary loading effect for a premium feel
      const originalText = this.innerText;
      this.innerText = "APPLYING...";

      setTimeout(() => {
        this.innerText = originalText;
        closeDrawer();
        console.log("Filters Applied successfully.");
      }, 400);
    });
  }

  // 4. Attach Listeners to Sort/Filter trigger items
  // Targeting your existing '.control-item' divs
  const controls = document.querySelectorAll(".control-item");
  if (controls.length >= 2) {
    controls[0].addEventListener("click", () => openDrawer("sort"));
    controls[1].addEventListener("click", () => openDrawer("filter"));
  }

  // 5. Close on Overlay or X click
  document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
});
